import { DatabaseSync } from "node:sqlite";
import { mkdirSync, writeFileSync, existsSync, unlinkSync } from "node:fs";
import path from "node:path";
import { Product, SiteConfig } from "@/types";

// ============================================
// SQLite connection (singleton, WAL for concurrency)
// ============================================

const DATABASE_PATH =
  process.env.DATABASE_PATH || path.join(/* turbopackIgnore: true */ process.cwd(), "data", "agntech.db");

declare global {
  var __agntechDb: DatabaseSync | undefined;
}

function getDb(): DatabaseSync {
  if (globalThis.__agntechDb) return globalThis.__agntechDb;

  const dir = path.dirname(DATABASE_PATH);
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });

  const db = new DatabaseSync(DATABASE_PATH);
  db.exec("PRAGMA journal_mode = WAL;");
  db.exec("PRAGMA busy_timeout = 5000;");
  db.exec("PRAGMA foreign_keys = ON;");
  initSchema(db);
  globalThis.__agntechDb = db;
  return db;
}

// ============================================
// Storage (local filesystem instead of Supabase Storage)
// ============================================

const UPLOAD_DIR =
  process.env.UPLOAD_DIR || path.join(/* turbopackIgnore: true */ process.cwd(), "public", "uploads");

export async function uploadFile(
  bucket: string,
  filePath: string,
  file: Buffer,
  _contentType: string
): Promise<string> {
  const destDir = path.join(UPLOAD_DIR, bucket);
  if (!existsSync(destDir)) mkdirSync(destDir, { recursive: true });
  const dest = path.join(destDir, path.basename(filePath));
  writeFileSync(dest, file);
  return `/uploads/${bucket}/${path.basename(filePath)}`;
}

export async function deleteFile(bucket: string, filePath: string): Promise<void> {
  const dest = path.join(UPLOAD_DIR, bucket, path.basename(filePath));
  if (existsSync(dest)) unlinkSync(dest);
}

// ============================================
// PRODUCTS
// ============================================

export async function getActiveProducts(): Promise<Product[]> {
  const db = getDb();
  const rows = db
    .prepare("SELECT * FROM products WHERE is_active = 1 ORDER BY created_at DESC")
    .all() as Record<string, unknown>[];
  return rows.map(mapProduct);
}

export async function getAllProducts(): Promise<Product[]> {
  const db = getDb();
  const rows = db
    .prepare("SELECT * FROM products ORDER BY created_at DESC")
    .all() as Record<string, unknown>[];
  return rows.map(mapProduct);
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const db = getDb();
  const row = db
    .prepare("SELECT * FROM products WHERE slug = ? AND is_active = 1")
    .get(slug) as Record<string, unknown> | undefined;
  return row ? mapProduct(row) : null;
}

export async function createProduct(
  product: Omit<Product, "id">
): Promise<Product> {
  const db = getDb();
  const id = crypto.randomUUID();
  db.prepare(
    `INSERT INTO products
       (id, slug, name, price, description, image_url, download_url, category, is_free, is_active)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    id,
    product.slug,
    product.name,
    product.price,
    product.description,
    product.imageUrl,
    product.downloadUrl,
    product.category,
    product.isFree ? 1 : 0,
    product.isActive ? 1 : 0
  );
  const row = db.prepare("SELECT * FROM products WHERE id = ?").get(id);
  return mapProduct(row as Record<string, unknown>);
}
export async function updateProduct(
  slug: string,
  updates: Partial<Product>
): Promise<Product> {
  const db = getDb();
  const prev = db
    .prepare("SELECT * FROM products WHERE slug = ?")
    .get(slug) as Record<string, unknown> | undefined;
  if (!prev) throw new Error("Product not found");

  const merged = mapProduct(prev);

  const next: Product = {
    id: merged.id,
    slug: updates.slug ?? merged.slug,
    name: updates.name ?? merged.name,
    price: updates.price ?? merged.price,
    description: updates.description ?? merged.description,
    imageUrl: updates.imageUrl ?? merged.imageUrl,
    downloadUrl: updates.downloadUrl ?? merged.downloadUrl,
    category: updates.category ?? merged.category,
    isFree: updates.isFree ?? merged.isFree,
    isActive: updates.isActive ?? merged.isActive,
  };

  db.prepare(
    `UPDATE products SET
       slug = ?, name = ?, price = ?, description = ?, image_url = ?, download_url = ?,
       category = ?, is_free = ?, is_active = ?, updated_at = datetime('now')
     WHERE slug = ?`
  ).run(
    next.slug,
    next.name,
    next.price,
    next.description,
    next.imageUrl,
    next.downloadUrl,
    next.category,
    next.isFree ? 1 : 0,
    next.isActive ? 1 : 0,
    slug
  );

  const row = db.prepare("SELECT * FROM products WHERE slug = ?").get(next.slug);
  return mapProduct(row as Record<string, unknown>);
}

export async function deleteProduct(slug: string): Promise<void> {
  const db = getDb();
  db.prepare("DELETE FROM products WHERE slug = ?").run(slug);
}

// ============================================
// TRANSACTIONS
// ============================================

export async function createTransaction(
  tx: Record<string, unknown>
): Promise<void> {
  const db = getDb();
  db.prepare(
    `INSERT INTO transactions
       (id, order_id, product_slug, customer_name, customer_email, gross_amount,
        status, payment_type, transaction_status, provider_transaction_id)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    crypto.randomUUID(),
    tx.orderId as string,
    tx.productSlug as string,
    tx.customerName as string,
    tx.customerEmail as string,
    tx.grossAmount as number,
    (tx.status as string) || "pending",
    toSql(tx.paymentType),
    toSql(tx.transactionStatus),
    toSql(tx.providerTransactionId)
  );
}

export async function updateTransaction(
  orderId: string,
  updates: Record<string, unknown>
): Promise<void> {
  const db = getDb();

  if (updates.status !== undefined) {
    db.prepare("UPDATE transactions SET status = ? WHERE order_id = ?").run(
      updates.status as string,
      orderId
    );
  }
  if (updates.paymentType !== undefined) {
    db.prepare("UPDATE transactions SET payment_type = ? WHERE order_id = ?").run(
      toSql(updates.paymentType),
      orderId
    );
  }
  if (updates.transactionStatus !== undefined) {
    db.prepare(
      "UPDATE transactions SET transaction_status = ? WHERE order_id = ?"
    ).run(toSql(updates.transactionStatus), orderId);
  }
  if (updates.providerTransactionId !== undefined) {
    db.prepare(
      "UPDATE transactions SET provider_transaction_id = ? WHERE order_id = ?"
    ).run(toSql(updates.providerTransactionId), orderId);
  }
  db.prepare(
    "UPDATE transactions SET updated_at = datetime('now') WHERE order_id = ?"
  ).run(orderId);
}

export async function getTransactionByOrderId(
  orderId: string
): Promise<Record<string, unknown> | null> {
  const db = getDb();
  const row = db
    .prepare("SELECT * FROM transactions WHERE order_id = ?")
    .get(orderId) as Record<string, unknown> | undefined;
  return row ?? null;
}

export async function getAllTransactions(): Promise<Record<string, unknown>[]> {
  const db = getDb();
  return db
    .prepare("SELECT * FROM transactions ORDER BY created_at DESC")
    .all() as Record<string, unknown>[];
}
// ============================================
// SITE CONFIG
// ============================================

export async function getSiteConfig(): Promise<SiteConfig> {
  const db = getDb();
  const row = db
    .prepare("SELECT * FROM site_config WHERE id = 1")
    .get() as Record<string, unknown> | undefined;
  if (!row) throw new Error("Site config not found");
  return mapSiteConfig(row);
}

export async function updateSiteConfig(
  updates: Partial<SiteConfig>
): Promise<SiteConfig> {
  const db = getDb();
  const current = await getSiteConfig();

  const site: SiteConfig = {
    username: updates.username ?? current.username,
    displayName: updates.displayName ?? current.displayName,
    bio: updates.bio ?? current.bio,
    profileImageUrl: updates.profileImageUrl ?? current.profileImageUrl,
    bannerImageUrl: updates.bannerImageUrl ?? current.bannerImageUrl,
    socialLinks: updates.socialLinks ?? current.socialLinks,
  };

  db.prepare(
    `UPDATE site_config SET
       username = ?, display_name = ?, bio = ?, profile_image_url = ?,
       banner_image_url = ?, social_links = ?, updated_at = datetime('now')
     WHERE id = 1`
  ).run(
    site.username,
    site.displayName,
    site.bio,
    site.profileImageUrl,
    site.bannerImageUrl,
    JSON.stringify(site.socialLinks)
  );

  return site;
}

// ============================================
// HELPERS
// ============================================

function mapProduct(row: Record<string, unknown>): Product {
  return {
    id: String(row.id ?? ""),
    slug: String(row.slug ?? ""),
    name: String(row.name ?? ""),
    price: Number(row.price ?? 0),
    description: String(row.description ?? ""),
    imageUrl: String(row.image_url ?? ""),
    downloadUrl: String(row.download_url ?? ""),
    category: (row.category as Product["category"]) || "tool",
    isFree: Boolean(Number(row.is_free) === 1),
    isActive: Boolean(Number(row.is_active) === 1),
  };
}

function mapSiteConfig(row: Record<string, unknown>): SiteConfig {
  let socialLinks = [];
  try {
    socialLinks = JSON.parse(String(row.social_links ?? "[]"));
  } catch {
    socialLinks = [];
  }
  return {
    username: String(row.username ?? "@agntech"),
    displayName: String(row.display_name ?? "agntech"),
    bio: String(row.bio ?? ""),
    profileImageUrl: String(row.profile_image_url ?? ""),
    bannerImageUrl: String(row.banner_image_url ?? ""),
    socialLinks: Array.isArray(socialLinks)
      ? (socialLinks as SiteConfig["socialLinks"])
      : [],
  };
}
// ============================================
// SCHEMA INIT (auto-create on first run)
// ============================================

function initSchema(db: DatabaseSync): void {
  db.exec(`
    CREATE TABLE IF NOT EXISTS products (
      id TEXT PRIMARY KEY,
      slug TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      price INTEGER NOT NULL DEFAULT 0,
      description TEXT DEFAULT '',
      image_url TEXT DEFAULT '',
      download_url TEXT DEFAULT '',
      category TEXT DEFAULT 'tool',
      is_free INTEGER DEFAULT 0,
      is_active INTEGER DEFAULT 1,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS transactions (
      id TEXT PRIMARY KEY,
      order_id TEXT UNIQUE NOT NULL,
      product_slug TEXT,
      customer_name TEXT,
      customer_email TEXT,
      gross_amount INTEGER DEFAULT 0,
      status TEXT DEFAULT 'pending',
      payment_type TEXT,
      transaction_status TEXT,
      provider_transaction_id TEXT,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS site_config (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      username TEXT DEFAULT '@agntech',
      display_name TEXT DEFAULT 'agntech',
      bio TEXT DEFAULT '',
      profile_image_url TEXT DEFAULT '',
      banner_image_url TEXT DEFAULT '',
      social_links TEXT DEFAULT '[]',
      updated_at TEXT DEFAULT (datetime('now'))
    );
  `);

  // Seed site config if missing
  const siteRow = db.prepare("SELECT id FROM site_config WHERE id = 1").get();
  if (!siteRow) {
    db.prepare(
      `INSERT INTO site_config (id, username, display_name, bio, social_links)
       VALUES (1, '@agntech', 'agntech', 'Tech Enthusiast 👨‍💻 - Building digital tools for the community.',
               '[]')`
    ).run();
  }

  // Seed a sample product if the catalog is empty
  const productCount = db.prepare("SELECT COUNT(*) AS c FROM products").get() as {
    c: number;
  };
  if ((productCount.c ?? 0) === 0) {
    db.prepare(
      `INSERT INTO products (id, slug, name, price, description, category, is_free, is_active)
       VALUES (?, 'vibecoding-nolimit', 'VibeCoding NoLimit', 0,
               'Ebook dan resource guide untuk vibe coding. Free download!', 'resource', 1, 1)`
    ).run(crypto.randomUUID());
  }
}

// Coerce a value to a SQLite-compatible parameter (string | number | null).
function toSql(value: unknown): string | number | null {
  if (value === null || value === undefined) return null;
  if (typeof value === "number") return value;
  if (typeof value === "boolean") return value ? 1 : 0;
  return String(value);
}
