-- AGNtech Database Migration (SQLite)
-- The app auto-creates this schema on first run via src/lib/db.ts.
-- Run this manually with the sqlite3 CLI if you prefer:
--   sqlite3 data/agntech.db < migration.sql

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

-- Default site config
INSERT OR IGNORE INTO site_config (id, username, display_name, bio, profile_image_url, banner_image_url, social_links)
VALUES (
  1,
  '@agntech',
  'agntech',
  'Tech Enthusiast 👨‍💻 - Building digital tools for the community. AI agents, OSINT, trading bots, and more.',
  'https://cdn.lynkid.my.id/profile/22-06-2025/1750598537612_3006747.webp',
  'https://cdn.lynkid.my.id/banner/11-04-2026/file_1775870919953_9957321.webp',
  '[
    {"platform": "tiktok", "label": "TikTok", "url": "https://tiktok.com/@adityagnwann"},
    {"platform": "telegram", "label": "Telegram", "url": "https://t.me/vibecodinglessugar"},
    {"platform": "youtube", "label": "YouTube", "url": "https://youtube.com/@agn_tech"},
    {"platform": "website", "label": "Website", "url": "https://adityagunawan-porto.vercel.app"}
  ]'
);

-- Seed products
INSERT OR IGNORE INTO products (slug, name, price, description, image_url, category, is_free, is_active) VALUES
('beliin-kopi-ya', 'Beliin Kopi Ya', 5000, 'Support kreator biar tetap semangat bikin tools keren. Beliin kopi virtual buat agntech!', 'https://cdn.lynkid.my.id/support/26-03-2026/1774539772840_4354215.webp', 'support', 0, 1),
('seeker-strike-v2', 'Seeker Strike V2', 10000, 'Advanced OSINT reconnaissance tool untuk mencari informasi dari berbagai sumber terbuka. Cocok untuk security researcher dan bug bounty hunter.', 'https://cdn.lynkid.my.id/products/07-06-2026/1780769818883_7981446.webp', 'tool', 0, 1),
('newclaw-ai-agent', 'NewClaw 2.0 AI Agent', 3000, 'AI agent cerdas untuk otomatisasi task programming, debugging, dan code generation. Support multiple LLM backend.', 'https://cdn.lynkid.my.id/products/31-03-2026/1774926363434_4295062.webp', 'ai', 0, 1),
('deepseek-wrapper', 'Deepseek Wrapper & ChatBot', 3000, 'Wrapper API Deepseek dengan UI chatbot siap pakai. Support streaming response, history chat, dan multiple conversation.', 'https://cdn.lynkid.my.id/products/23-03-2026/1774273761070_7518505.webp', 'ai', 0, 1),
('vibecoding-nolimit', 'VibeCoding NoLimit', 0, 'Ebook dan resource guide untuk vibe coding - cara build aplikasi full-stack dengan bantuan AI tanpa batasan. Free download!', 'https://cdn.lynkid.my.id/products/10-04-2026/1775833876555_9346788.webp', 'resource', 1, 1),
('autotrading-demo', 'AutoTrading Demo', 0, 'Demo bot trading otomatis dengan strategi grid dan DCA. Pelajari cara kerja algo trading sebelum deploy ke real market.', 'https://cdn.lynkid.my.id/products/04-04-2026/1775320042536_6448940.webp', 'tool', 1, 1);