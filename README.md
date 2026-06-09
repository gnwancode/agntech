# AGNtech — Digital Product Store

Landing page toko produk digital dengan pembayaran **Midtrans** dan database **Supabase**. Dibangun dengan **Next.js 15** + **TypeScript** + **TypeUI Neobrutalism** design system.

## Live

[landingpage-ochre-nu.vercel.app](https://landingpage-ochre-nu.vercel.app)

## Tech Stack

| Layer | Tech |
|-------|------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 + TypeUI Neobrutalism |
| Database | Supabase (PostgreSQL) |
| Storage | Supabase Storage (images + files) |
| Payment | Midtrans Snap |
| Admin Auth | HMAC-signed session cookie + rate limiting |
| Deploy | Vercel + GitHub auto-deploy |

## Features

- **Landing Page** — Neobrutalism design: bold borders, hard shadows, high contrast
- **Product Catalog** — 6 produk digital (tools, AI, resources)
- **Midtrans Payment** — Snap popup: BCA, GoPay, QRIS, OVO, Dana, ShopeePay, dll
- **Checkout Flow** — Form (nama + email) → Snap popup → Success page
- **Admin Panel** — Full CRUD produk + edit site config + upload gambar/ZIP ke Supabase
- **Transaction Dashboard** — Lihat semua transaksi + status + revenue stats
- **Webhook Callback** — Midtrans notification auto-update status
- **Rate Limiting** — Admin login: max 5 attempts per 15 menit

## Setup

### 1. Supabase

```bash
# Buka migration.sql → copy semua → run di Supabase SQL Editor
```

### 2. Midtrans

Daftar di [midtrans.com](https://midtrans.com) untuk Server Key + Client Key.

### 3. Environment Variables

Copy `.env.example` ke `.env.local`:

```env
ADMIN_PASSWORD=your-secure-password

MIDTRANS_SERVER_KEY=SB-Mid-server-xxx
MIDTRANS_CLIENT_KEY=SB-Mid-client-xxx
NEXT_PUBLIC_MIDTRANS_CLIENT_KEY=SB-Mid-client-xxx
NEXT_PUBLIC_MIDTRANS_SNAP_URL=https://app.sandbox.midtrans.com/snap/snap.js
MIDTRANS_PRODUCTION=false

SUPABASE_URL=https://xxxxx.supabase.co
SUPABASE_ANON_KEY=eyJhbGciOi...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOi...
```

### 4. Run

```bash
npm install
npm run dev
```

## Routes

| Route | Description |
|-------|-------------|
| `/` | Landing page |
| `/checkout/[slug]` | Checkout + Midtrans Snap |
| `/payment/success` | Payment success page |
| `/admin` | Admin login |
| `/admin/dashboard` | Admin panel (CRUD + stats + transactions) |
| `/api/payment` | Generate Snap token |
| `/api/payment/callback` | Midtrans webhook |
| `/api/payment/status` | Check transaction status |
| `/api/admin/products` | CRUD produk |
| `/api/admin/site` | Site config |
| `/api/admin/transactions` | List transactions |
| `/api/admin/upload` | Upload file ke Supabase Storage |

## Midtrans Callback

Set Midtrans notification URL di dashboard:

```
https://domain-kamu.vercel.app/api/payment/callback
```

## Project Structure

```
src/
├── app/
│   ├── page.tsx                # Landing page
│   ├── layout.tsx              # Root layout + Inter font
│   ├── globals.css             # Neobrutalism tokens
│   ├── admin/                  # Admin panel
│   ├── checkout/[slug]/        # Checkout page
│   ├── payment/success/        # Success page
│   └── api/                    # API routes
├── components/
│   ├── landing/                # Navbar, Hero, Products, FAQ, Footer
│   ├── admin/                  # Admin components
│   └── ui/                     # Button, Card, Badge, Input, Accordion
├── lib/
│   ├── supabase.ts             # Supabase client (public + admin)
│   ├── db.ts                   # Database query functions
│   ├── midtrans.ts             # Midtrans Snap client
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
