import { supabasePublic, supabaseAdmin } from "./supabase";
import { Product, SiteConfig } from "@/types";

// ============================================
// PRODUCTS (public reads use anon key)
// ============================================

export async function getActiveProducts(): Promise<Product[]> {
  const { data, error } = await supabasePublic
    .from("products")
    .select("*")
    .eq("is_active", true)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return (data || []).map(mapProduct);
}

export async function getAllProducts(): Promise<Product[]> {
  const { data, error } = await supabaseAdmin
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return (data || []).map(mapProduct);
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const { data, error } = await supabasePublic
    .from("products")
    .select("*")
    .eq("slug", slug)
    .eq("is_active", true)
    .maybeSingle();

  if (error) throw error;
  return data ? mapProduct(data) : null;
}

export async function createProduct(
  product: Omit<Product, "id">
): Promise<Product> {
  const { data, error } = await supabaseAdmin
    .from("products")
    .insert({
      slug: product.slug,
      name: product.name,
      price: product.price,
      description: product.description,
      image_url: product.imageUrl,
      download_url: product.downloadUrl,
      category: product.category,
      is_free: product.isFree,
      is_active: product.isActive,
    })
    .select()
    .single();

  if (error) throw error;
  return mapProduct(data);
}

export async function updateProduct(
  slug: string,
  updates: Partial<Product>
): Promise<Product> {
  const dbUpdates: Record<string, unknown> = {};
  if (updates.name !== undefined) dbUpdates.name = updates.name;
  if (updates.price !== undefined) dbUpdates.price = updates.price;
  if (updates.description !== undefined) dbUpdates.description = updates.description;
  if (updates.imageUrl !== undefined) dbUpdates.image_url = updates.imageUrl;
  if (updates.downloadUrl !== undefined) dbUpdates.download_url = updates.downloadUrl;
  if (updates.category !== undefined) dbUpdates.category = updates.category;
  if (updates.isFree !== undefined) dbUpdates.is_free = updates.isFree;
  if (updates.isActive !== undefined) dbUpdates.is_active = updates.isActive;

  const { data, error } = await supabaseAdmin
    .from("products")
    .update(dbUpdates)
    .eq("slug", slug)
    .select()
    .single();

  if (error) throw error;
  return mapProduct(data);
}

export async function deleteProduct(slug: string): Promise<void> {
  const { error } = await supabaseAdmin.from("products").delete().eq("slug", slug);
  if (error) throw error;
}

// ============================================
// TRANSACTIONS (admin-only, service role)
// ============================================

export async function createTransaction(
  tx: Record<string, unknown>
): Promise<void> {
  const { error } = await supabaseAdmin.from("transactions").insert({
    order_id: tx.orderId,
    product_slug: tx.productSlug,
    customer_name: tx.customerName,
    customer_email: tx.customerEmail,
    gross_amount: tx.grossAmount,
    status: tx.status || "pending",
  });
  if (error) throw error;
}

export async function updateTransaction(
  orderId: string,
  updates: Record<string, unknown>
): Promise<void> {
  const dbUpdates: Record<string, unknown> = {};
  if (updates.status !== undefined) dbUpdates.status = updates.status;
  if (updates.paymentType !== undefined) dbUpdates.payment_type = updates.paymentType;
  if (updates.transactionStatus !== undefined)
    dbUpdates.transaction_status = updates.transactionStatus;
  if (updates.fraudStatus !== undefined) dbUpdates.fraud_status = updates.fraudStatus;

  const { error } = await supabaseAdmin
    .from("transactions")
    .update(dbUpdates)
    .eq("order_id", orderId);
  if (error) throw error;
}

export async function getTransactionByOrderId(
  orderId: string
): Promise<Record<string, unknown> | null> {
  const { data, error } = await supabaseAdmin
    .from("transactions")
    .select("*")
    .eq("order_id", orderId)
    .maybeSingle();

  if (error) throw error;
  return data ? (data as Record<string, unknown>) : null;
}

export async function getAllTransactions(): Promise<Record<string, unknown>[]> {
  const { data, error } = await supabaseAdmin
    .from("transactions")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return (data || []) as Record<string, unknown>[];
}

// ============================================
// SITE CONFIG
// ============================================

export async function getSiteConfig(): Promise<SiteConfig> {
  const { data, error } = await supabasePublic
    .from("site_config")
    .select("*")
    .eq("id", 1)
    .maybeSingle();

  if (error) throw error;
  if (!data) throw new Error("Site config not found");
  return mapSiteConfig(data);
}

export async function updateSiteConfig(
  updates: Partial<SiteConfig>
): Promise<SiteConfig> {
  const dbUpdates: Record<string, unknown> = {};
  if (updates.username !== undefined) dbUpdates.username = updates.username;
  if (updates.displayName !== undefined) dbUpdates.display_name = updates.displayName;
  if (updates.bio !== undefined) dbUpdates.bio = updates.bio;
  if (updates.profileImageUrl !== undefined)
    dbUpdates.profile_image_url = updates.profileImageUrl;
  if (updates.bannerImageUrl !== undefined)
    dbUpdates.banner_image_url = updates.bannerImageUrl;
  if (updates.socialLinks !== undefined) dbUpdates.social_links = updates.socialLinks;

  const { data, error } = await supabaseAdmin
    .from("site_config")
    .update(dbUpdates)
    .eq("id", 1)
    .select()
    .single();

  if (error) throw error;
  return mapSiteConfig(data);
}

// ============================================
// STORAGE (admin-only, service role)
// ============================================

export async function uploadFile(
  bucket: string,
  filePath: string,
  file: Buffer,
  contentType: string
): Promise<string> {
  const { error } = await supabaseAdmin.storage
    .from(bucket)
    .upload(filePath, file, {
      contentType,
      upsert: true,
    });

  if (error) throw error;

  const { data } = supabaseAdmin.storage.from(bucket).getPublicUrl(filePath);
  return data.publicUrl;
}

export async function deleteFile(
  bucket: string,
  filePath: string
): Promise<void> {
  const { error } = await supabaseAdmin.storage.from(bucket).remove([filePath]);
  if (error) throw error;
}

// ============================================
// HELPERS
// ============================================

function mapProduct(row: Record<string, unknown>): Product {
  return {
    id: row.id as string,
    slug: row.slug as string,
    name: row.name as string,
    price: row.price as number,
    description: (row.description as string) || "",
    imageUrl: (row.image_url as string) || "",
    downloadUrl: (row.download_url as string) || "",
    category: (row.category as Product["category"]) || "tool",
    isFree: row.is_free as boolean,
    isActive: row.is_active as boolean,
  };
}

function mapSiteConfig(row: Record<string, unknown>): SiteConfig {
  return {
    username: (row.username as string) || "@agntech",
    displayName: (row.display_name as string) || "agntech",
    bio: (row.bio as string) || "",
    profileImageUrl: (row.profile_image_url as string) || "",
    bannerImageUrl: (row.banner_image_url as string) || "",
    socialLinks: (row.social_links as SiteConfig["socialLinks"]) || [],
  };
}
