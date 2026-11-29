# SyauqiDev — Jasa Pembuatan Website Profesional & Full-Stack Web Studio

Website **Company Profile & Portofolio IT Resmi SyauqiDev** — studio jasa pembuatan website profesional & solusi IT modern yang didirikan oleh **Syauqi Abduraffi, S.Kom.** (Owner & Lead Full-Stack Developer). Dibangun menggunakan arsitektur modern **Next.js 14 App Router, TypeScript, Tailwind CSS, dan AppDashboard Admin CMS** yang 100% responsif di semua perangkat (Smartphone, Tablet, Laptop, hingga Layar 4K).

---

## 🌟 Identitas Usaha & Pemilik

- **Nama Usaha**: **SyauqiDev**
- **Owner & Founder**: **Syauqi Abduraffi, S.Kom.**
- **Spesialisasi**: Full-Stack Web Developer (Frontend UI/UX, Backend Admin CMS, RESTful API & Database SQL)
- **Katalog Layanan**: Company Profile Bisnis, Toko Online / E-Commerce, Landing Page UMKM, Portal Instansi & Web App Custom
- **Kontak & Konsultasi**: [WhatsApp / Telepon: +62 812-8899-7766](https://wa.me/6281288997766) • Email: `syauqi.informatika@devmail.id`
- **Official Website**: [https://company-profile-roan-theta.vercel.app](https://company-profile-roan-theta.vercel.app)

---

## ✨ Fitur Unggulan Website

1. **Antarmuka Premium & 100% Mobile Responsive**:
   - **Mobile (Smartphone)**: Navbar ramping dengan logo, tombol *Pesan Website*, dan menu drawer hamburger `[☰]` tanpa terpotong (*zero clipping*), dilengkapi *quick-action* WA.
   - **Desktop & Layar Lebar**: Glassmorphic single-line navbar, slider hero dinamis, telemetri live developer terminal, dan indikator status *Open Order*.
2. **Katalog Paket Web & Simulasi Estimasi Proyek (`#simpus-live`)**:
   - Calon klien dapat memilih paket website (Company Profile, E-Commerce, Landing Page, SaaS Dashboard), menghitung kalkulasi estimasi harga proyek secara interaktif, dan langsung memesan via modal WhatsApp/Email.
3. **AppDashboard Admin CMS Terpadu (`/admin`)**:
   - Login terproteksi multi-role (Admin & User).
   - Live database viewer & editor untuk 5 tabel RBAC (`syauqidev_db`): `user`, `user_role`, `user_menu`, `user_access_menu`, dan `user_sub_menu`.
   - Manajemen Pesan Masuk (Inquiries), Booking Konsultasi, Portofolio Karya, Layanan Jasa, hingga pengaturan Branding (Logo & Favicon).
4. **Database Persisten**:
   - Pengembangan lokal memakai `data/company_db.json`; deployment production memakai Supabase PostgreSQL agar perubahan CRUD tetap tersimpan dan tidak hilang saat serverless function berganti.
   - Admin CMS menggunakan sesi cookie `HttpOnly`; endpoint pengelolaan dan data privat hanya tersedia setelah login.
5. **SEO & Google Search Console Ready**:
   - Dilengkapi `sitemap.ts`, `robots.ts`, OpenGraph metadata, JSON-LD schema, serta token verifikasi Google Search Console.

---

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, Lucide React Icons
- **Backend**: Next.js Serverless Route Handlers, Node.js API
- **Database**: Hybrid JSON Engine / MySQL Schema Ready (`syauqidev_db`)
- **Deployment**: Vercel Serverless Edge Network

---

## 🚀 Menjalankan di Komputer Lokal

1. Pastikan Anda telah menginstal versi Node.js yang tercantum di `.node-version`.
2. Salin `.env.example` menjadi `.env.local`, lalu atur `ADMIN_EMAIL`, `ADMIN_PASSWORD`, dan `ADMIN_SESSION_SECRET` dengan nilai rahasia milik Anda. Supabase tidak diperlukan untuk pengembangan lokal.
3. Jalankan perintah instalasi dan server development:
   ```bash
   npm install
   npm run dev
   ```
4. Buka browser:
   - **Landing Page**: [http://localhost:3000](http://localhost:3000)
   - **Admin Dashboard**: [http://localhost:3000/admin](http://localhost:3000/admin)

## ⚙️ Konfigurasi Admin dan Supabase untuk Production

1. Buat proyek Supabase dan jalankan SQL pada `supabase/migrations/20261129000000_company_database.sql` melalui SQL Editor.
2. Salin `.env.example` ke `.env.local` untuk lokal atau atur variabel yang sama pada Environment Variables deployment:
   - `SUPABASE_URL` dan `SUPABASE_SERVICE_ROLE_KEY` dari pengaturan proyek Supabase.
   - `ADMIN_EMAIL`, `ADMIN_PASSWORD` (kata sandi kuat pilihan sendiri), dan `ADMIN_SESSION_SECRET` (nilai acak minimal 32 karakter).
3. Simpan `SUPABASE_SERVICE_ROLE_KEY` hanya di server; jangan pernah memakai awalan `NEXT_PUBLIC_` atau mengirimkannya ke browser.
4. Saat deployment production pertama, backend otomatis membuat satu record database awal dari data seed jika tabel masih kosong. Selanjutnya perubahan konten melalui `/admin` tersimpan di Supabase.

Website tetap bisa dijalankan lokal memakai file JSON tanpa Supabase. Environment admin tetap perlu diisi agar dapat login ke `/admin`.

---

## 📄 Lisensi & Hak Cipta

Hak Cipta © 2026 **SyauqiDev** by **Syauqi Abduraffi, S.Kom.** Seluruh hak cipta dilindungi undang-undang.
