# AGNtech — Digital Product Store

Landing page toko produk digital dengan pembayaran **Xenithpay** (hosted payment link) dan database **SQLite** lokal. Dibangun dengan **Next.js 16** + **TypeScript** + **Neobrutalism** design system. Siap di-deploy ke **VPS** dengan domain sendiri (tanpa Vercel / Supabase).

## Tech Stack

| Layer | Tech |
|-------|------|
| Framework | Next.js 16 (App Router, Node runtime) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 + Neobrutalism |
| Database | SQLite via `node:sqlite` (zero native dependency) |
| Storage | Filesystem lokal (`public/uploads`) |
| Payment | Xenithpay Payment Link (hosted checkout page) |
| Admin Auth | HMAC-signed session cookie + rate limiting |
| Deploy | Node server + reverse proxy (Caddy/NGINX) |

## Features

- **Landing Page** — Neobrutalism design: bold borders, hard shadows, high contrast
- **Product Catalog** — Produk digital (tools, AI, resources, support)
- **Xenithpay Payment** — Hosted checkout page (BCA, GoPay, QRIS, OVO, dll)
- **Checkout Flow** — Form (nama + email + TnC) → Redirect ke payment link → Success page
- **Admin Panel** — CRUD produk + edit site config + upload gambar/ZIP ke file lokal
- **Transaction Dashboard** — Semua transaksi + status + revenue stats
- **Webhook Callback** — Verifikasi signature + auto-update status transaksi
- **Rate Limiting** — Admin login: max 5 attempts per 15 menit

## Setup Lokal

### 1. Install

```bash
npm install
```

### 2. Environment Variables

Copy `.env.example` ke `.env.local`:

```env
ADMIN_PASSWORD=your-secure-password

XENITH_ACCESS_KEY=ak-xxxxxxxx
XENITH_SECRET_KEY=sk-xxxxxxxx
XENITH_WEBHOOK_SECRET=xxxxxxxx
XENITH_PRODUCTION=false

PUBLIC_BASE_URL=http://localhost:3000
DATABASE_PATH=./data/agntech.db
UPLOAD_DIR=./public/uploads
```

- Dapatkan **Access Key** & **Secret Key** dari dashboard Xenith (sandbox: `app.sandbox.xenithpay.com`).
- `XENITH_WEBHOOK_SECRET` dipakai untuk memverifikasi signature webhook.
- Database SQLite dibuat otomatis saat pertama kali server jalan (`src/lib/db.ts`).
- Jalankan `migration.sql` hanya jika ingin seeding manual.

### 3. Run

```bash
npm run dev
```

Open http://localhost:3000

## Routes

| Route | Description |
|-------|-------------|
| `/` | Landing page |
| `/checkout/[slug]` | Checkout → redirect ke Xenith payment link |
| `/payment/success` | Payment success page |
| `/admin` | Admin login |
| `/admin/dashboard` | Admin panel (CRUD + stats + transactions) |
| `/api/payment` | Buat Xenith payment link |
| `/api/payment/callback` | Xenith webhook (signature-verified) |
| `/api/payment/status` | Cek status payment link |
| `/api/admin/products` | CRUD produk |
| `/api/admin/site` | Site config |
| `/api/admin/transactions` | List transaksi |
| `/api/admin/upload` | Upload file ke filesystem lokal |

## Xenithpay Webhook

Set callback URL di dashboard Xenith (Payment Link):

```
https://domain-kamu.com/api/payment/callback
```

Xenith mengirim POST ke URL tersebut saat status berubah (SUCCESS, EXPIRED, dll). Signature diverifikasi dengan `XENITH_WEBHOOK_SECRET`.

> Pastikan `PUBLIC_BASE_URL` diisi domain publik kamu. Value ini dipakai untuk `redirectUrl`, webhook, dan metadata SEO.

## Deploy ke VPS

1. **Build & start** (Node 22+ / 24+ disarankan karena memakai `node:sqlite`):

   ```bash
   npm ci
   npm run build
   npm run start
   ```

2. **Reverse proxy** (contoh Caddy):

   ```
   yourdomain.com {
       reverse_proxy 127.0.0.1:3000
   }
   ```

3. **Process manager** (contoh PM2):

   ```bash
   pm2 start npm --name agntech -- run start
   pm2 save
   pm2 startup
   ```

4. **Persistence**: `data/agntech.db` dan `public/uploads` dibuat saat runtime dan tersimpan di disk VPS. Back up dua folder ini secara berkala.

> Catatan: `node:sqlite` adalah modul bawaan Node (tanpa native addon), jadi tidak butuh build tool di VPS.

## Project Structure

```
src/
├── app/
│   ├── page.tsx                # Landing page
│   ├── layout.tsx              # Root layout + metadata (PUBLIC_BASE_URL)
│   ├── admin/                  # Admin panel
│   ├── checkout/[slug]/        # Checkout page
│   ├── payment/success/        # Success page
│   └── api/                    # API routes (payment, admin)
├── components/
│   ├── landing/                # Navbar, Hero, Products, FAQ, Footer
│   └── ui/                     # Button, Card, Badge, Input, Accordion
├── lib/
│   ├── db.ts                   # SQLite queries + local file storage
│   ├── xenithpay.ts            # Xenithpay client + signature + webhook verify
│   └── auth.ts                 # HMAC-signed session auth
└── types/
    └── index.ts                # TypeScript types
```

## Design System — Neobrutalism

| Token | Value |
|-------|-------|
| Primary | `#FDC800` (yellow) |
| Secondary | `#432DD7` (violet) |
| Borders | 3px solid black |
| Shadows | 4px offset, solid black, no blur |
| Font | Inter + JetBrains Mono |

## License

MIT
