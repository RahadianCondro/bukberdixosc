# 🍃 Kampoeng Tebunan — Sistem Pemesanan Online

Website pemesanan menu berbasis Next.js + Supabase.

---

## 🚀 Setup Cepat

### 1. Clone & Install
```bash
npm install
```

### 2. Buat database di Supabase

Buka [supabase.com](https://supabase.com), buat project baru, lalu jalankan SQL ini di **SQL Editor**:

```sql
-- Tabel pesanan
create table orders (
  id uuid default gen_random_uuid() primary key,
  created_at timestamptz default now() not null,
  nama text not null,
  meja text default '-',
  items jsonb not null default '[]',
  total integer not null default 0,
  komentar text default ''
);

-- Aktifkan RLS (Row Level Security)
alter table orders enable row level security;

-- Policy: siapa saja boleh INSERT (pelanggan bisa pesan)
create policy "allow insert for all"
  on orders for insert
  to anon
  with check (true);

-- Policy: siapa saja boleh SELECT (admin bisa baca)
-- Catatan: untuk production, sebaiknya batasi dengan service_role key
create policy "allow select for all"
  on orders for select
  to anon
  using (true);
```

### 3. Isi environment variables

Salin `.env.example` menjadi `.env.local`:
```bash
cp .env.example .env.local
```

Lalu isi dengan nilai dari **Supabase Dashboard → Project Settings → API**:
```
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
NEXT_PUBLIC_ADMIN_SECRET=ganti-dengan-kata-rahasia-anda
```

### 4. Jalankan dev server
```bash
npm run dev
```

---

## 📄 Halaman

| URL | Keterangan |
|-----|------------|
| `/` | Menu untuk pelanggan — pilih menu, tambah ke keranjang, isi nama & komentar, pesan |
| `/admin?key=ADMIN_SECRET` | Panel admin — lihat semua pesanan, export ke Excel |
| `/api/orders` | API endpoint (POST: tambah pesanan, GET: ambil semua) |
| `/api/export` | Download file Excel semua pesanan |

**Contoh URL admin:**
```
https://namadomain.com/admin?key=tebunan-admin-rahasia-2024
```
Ganti `tebunan-admin-rahasia-2024` sesuai nilai `NEXT_PUBLIC_ADMIN_SECRET` di `.env.local`.

---

## 🌐 Deploy ke Vercel

```bash
npm install -g vercel
vercel
```

Atau push ke GitHub, lalu connect ke Vercel. Jangan lupa tambahkan environment variables di **Vercel Dashboard → Project → Settings → Environment Variables**.

---

## 📊 Export Excel

Klik tombol **Export Excel** di halaman admin. File akan didownload dengan format:

| No. Order | Waktu | Nama | Meja | Menu | Qty | Harga Satuan | Subtotal | Total Order | Komentar |
|-----------|-------|------|------|------|-----|-------------|---------|------------|---------|

---

## 🏗️ Struktur Folder

```
tebunan-order/
├── lib/
│   ├── supabase.ts        # Supabase client
│   └── menuData.ts        # Semua data menu
├── pages/
│   ├── _app.tsx
│   ├── index.tsx          # Halaman menu (pelanggan)
│   ├── index.module.css
│   ├── admin.tsx          # Halaman admin
│   ├── admin.module.css
│   └── api/
│       ├── orders.ts      # POST + GET orders
│       └── export.ts      # Export Excel
├── styles/
│   └── globals.css
├── .env.example
└── package.json
```
