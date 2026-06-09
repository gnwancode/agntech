-- AGNtech Database Migration
-- Run this in Supabase SQL Editor

-- ============================================
-- 1. PRODUCTS TABLE
-- ============================================
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  price INTEGER NOT NULL DEFAULT 0,
  description TEXT DEFAULT '',
  image_url TEXT DEFAULT '',
  download_url TEXT DEFAULT '',
  category TEXT DEFAULT 'tool' CHECK (category IN ('tool', 'ai', 'resource', 'support')),
  is_free BOOLEAN DEFAULT false,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_products_slug ON products(slug);
CREATE INDEX idx_products_active ON products(is_active);

-- ============================================
-- 2. TRANSACTIONS TABLE
-- ============================================
CREATE TABLE transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id TEXT UNIQUE NOT NULL,
  product_slug TEXT,
  customer_name TEXT,
  customer_email TEXT,
  gross_amount INTEGER DEFAULT 0,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'success', 'failure')),
  payment_type TEXT,
  transaction_status TEXT,
  fraud_status TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_transactions_order_id ON transactions(order_id);
CREATE INDEX idx_transactions_status ON transactions(status);
CREATE INDEX idx_transactions_created_at ON transactions(created_at DESC);

-- ============================================
-- 3. SITE CONFIG TABLE (singleton)
-- ============================================
CREATE TABLE site_config (
  id INTEGER PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  username TEXT DEFAULT '@agntech',
  display_name TEXT DEFAULT 'agntech',
  bio TEXT DEFAULT 'Tech Enthusiast 👨‍💻 - Building digital tools for the community. AI agents, OSINT, trading bots, and more.',
  profile_image_url TEXT DEFAULT 'https://cdn.lynkid.my.id/profile/22-06-2025/1750598537612_3006747.webp',
  banner_image_url TEXT DEFAULT 'https://cdn.lynkid.my.id/banner/11-04-2026/file_1775870919953_9957321.webp',
  social_links JSONB DEFAULT '[]',
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Insert default site config
INSERT INTO site_config (id, username, display_name, bio, profile_image_url, banner_image_url, social_links)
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
  ]'::jsonb
);

-- ============================================
-- 4. SEED PRODUCTS
-- ============================================
INSERT INTO products (slug, name, price, description, image_url, category, is_free, is_active) VALUES
('beliin-kopi-ya', 'Beliin Kopi Ya', 5000, 'Support kreator biar tetap semangat bikin tools keren. Beliin kopi virtual buat agntech!', 'https://cdn.lynkid.my.id/support/26-03-2026/1774539772840_4354215.webp', 'support', false, true),
('seeker-strike-v2', 'Seeker Strike V2', 10000, 'Advanced OSINT reconnaissance tool untuk mencari informasi dari berbagai sumber terbuka. Cocok untuk security researcher dan bug bounty hunter.', 'https://cdn.lynkid.my.id/products/07-06-2026/1780769818883_7981446.webp', 'tool', false, true),
('newclaw-ai-agent', 'NewClaw 2.0 AI Agent', 3000, 'AI agent cerdas untuk otomatisasi task programming, debugging, dan code generation. Support multiple LLM backend.', 'https://cdn.lynkid.my.id/products/31-03-2026/1774926363434_4295062.webp', 'ai', false, true),
('deepseek-wrapper', 'Deepseek Wrapper & ChatBot', 3000, 'Wrapper API Deepseek dengan UI chatbot siap pakai. Support streaming response, history chat, dan multiple conversation.', 'https://cdn.lynkid.my.id/products/23-03-2026/1774273761070_7518505.webp', 'ai', false, true),
('vibecoding-nolimit', 'VibeCoding NoLimit', 0, 'Ebook dan resource guide untuk vibe coding - cara build aplikasi full-stack dengan bantuan AI tanpa batasan. Free download!', 'https://cdn.lynkid.my.id/products/10-04-2026/1775833876555_9346788.webp', 'resource', true, true),
('autotrading-demo', 'AutoTrading Demo', 0, 'Demo bot trading otomatis dengan strategi grid dan DCA. Pelajari cara kerja algo trading sebelum deploy ke real market.', 'https://cdn.lynkid.my.id/products/04-04-2026/1775320042536_6448940.webp', 'tool', true, true);

-- ============================================
-- 5. ROW LEVEL SECURITY (RLS)
-- ============================================
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_config ENABLE ROW LEVEL SECURITY;

-- Public read for products (active only)
CREATE POLICY "Public read active products" ON products
  FOR SELECT USING (is_active = true);

-- Public read site config
CREATE POLICY "Public read site config" ON site_config
  FOR SELECT USING (true);

-- Service role can do everything (used by API routes)
CREATE POLICY "Service role full access products" ON products
  FOR ALL USING (true) WITH CHECK (true);

CREATE POLICY "Service role full access transactions" ON transactions
  FOR ALL USING (true) WITH CHECK (true);

CREATE POLICY "Service role full access site_config" ON site_config
  FOR ALL USING (true) WITH CHECK (true);

-- ============================================
-- 6. STORAGE BUCKETS
-- ============================================
INSERT INTO storage.buckets (id, name, public) VALUES
  ('product-images', 'product-images', true),
  ('product-files', 'product-files', false);

-- Storage policies
CREATE POLICY "Public read product images" ON storage.objects
  FOR SELECT USING (bucket_id = 'product-images');

CREATE POLICY "Service role upload product images" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'product-images');

CREATE POLICY "Service role delete product images" ON storage.objects
  FOR DELETE USING (bucket_id = 'product-images');

CREATE POLICY "Service role upload product files" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'product-files');

CREATE POLICY "Service role delete product files" ON storage.objects
  FOR DELETE USING (bucket_id = 'product-files');

-- ============================================
-- 7. UPDATED_AT TRIGGER
-- ============================================
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_products_updated_at
  BEFORE UPDATE ON products
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_transactions_updated_at
  BEFORE UPDATE ON transactions
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_site_config_updated_at
  BEFORE UPDATE ON site_config
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();
