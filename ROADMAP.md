# Project Development Roadmap

**Proyek:** Griya Asri Residence  
**Estimasi Total Durasi:** 5 Minggu (5 Fase)  

---

## Fase 1: Inisialisasi Proyek & Fondasi Database (Minggu 1)
*Target: Struktur proyek siap, database PostgreSQL terhubung, dan aturan `taste-skill` aktif.*

- [x] **Setup Repositori:** Inisialisasi struktur folder `apps/backend` (NestJS) dan `apps/frontend` (React + Vite + TypeScript).
- [ ] **Konfigurasi Database:** Instalasi Prisma ORM pada NestJS, menghubungkan ke PostgreSQL, dan membuat `schema.prisma` sesuai dokumen `architecture.md`.
- [ ] **Database Seeding:** Membuat skrip `seed.ts` untuk akun Super Admin awal, konfigurasi situs default, dan 3 contoh tipe kamar (Standard, Deluxe, VIP).
- [x] **Setup Frontend & UI Rules:** Instalasi Tailwind CSS, konfigurasi *design tokens* warna Griya Asri, dan verifikasi aturan `Leonxlnx/taste-skill` pada proyek.

---

## Fase 2: Pengembangan Core Backend API (Minggu 2)
*Target: Seluruh endpoint publik dan admin berfungsi dengan validasi dan keamanan lengkap.*

- [ ] **Modul Autentikasi (`AuthModule`):** Implementasi login admin, hashing password (`bcrypt`), dan proteksi rute menggunakan `JwtAuthGuard`.
- [ ] **Modul Kamar (`RoomsModule`):**
  - [ ] Endpoint publik untuk mengambil daftar tipe kamar dan unit kamar yang tersedia.
  - [ ] Endpoint admin untuk CRUD tipe kamar, unit kamar, serta fitur *upload* foto kamar.
- [ ] **Modul Pemesanan (`BookingsModule`):**
  - [ ] Endpoint publik `POST /api/public/bookings` dengan validasi DTO (Nama, Alamat, No. Telp, Pekerjaan, Rencana Tgl Penempatan), *rate limiting*, dan transaksi atomik penguncian status kamar.
  - [ ] Endpoint admin untuk melihat daftar booking, *Approve* (otomatis buat data penghuni), dan *Reject*.
- [ ] **Modul Penghuni & Konfigurasi (`TenantsModule` & `ConfigsModule`):** CRUD penghuni aktif dan pengelolaan konten dinamis landing page.
- [ ] **Dokumentasi API:** Aktivasi Swagger UI di `/api/docs`.

---

## Fase 3: Pengembangan Portal Publik / Landing Page (Minggu 3)
*Target: Pengunjung dapat menjelajahi website dan memesan kamar lewat pop-up tanpa login.*

- [ ] **Struktur Layout Publik:** Pembuatan Navbar responsif (tanpa tombol login user) dan Footer informasi kos.
- [ ] **Landing Page Sections:**
  - [ ] *Hero Section* dinamis yang mengambil teks dan gambar dari API konfigurasi.
  - [ ] *Facilities & Rules Section* (informasi fasilitas umum & aturan kos campur).
  - [ ] *Location Section* (peta lokasi & akses sekitar).
- [ ] **Katalog & Filter Kamar:** Tampilan kartu tipe kamar dengan galeri foto, fasilitas, harga per bulan, indikator sisa kamar, dan filter ketersediaan.
- [ ] **Pop-Up Form Pemesanan (`BookingModal`):**
  - [ ] Implementasi modal ergonomis sesuai aturan `taste-skill`.
  - [ ] Form input: Nama Lengkap, Alamat, No. Telepon, Pekerjaan, Rencana Tanggal Penempatan Kamar, dan pemilihan nomor kamar tersedia.
  - [ ] Halaman/tampilan konfirmasi sukses berisi Kode Booking & tombol *Redirect ke WhatsApp Admin*.

---

## Fase 4: Pengembangan Dashboard Admin (Minggu 4)
*Target: Pemilik/Admin kos dapat mengelola operasional harian sepenuhnya melalui web.*

- [ ] **Halaman Login Admin (`/admin/login`):** Form login terproteksi beserta penyimpanan token JWT yang aman.
- [ ] **Dashboard Overview:** Kartu statistik okupansi *real-time* dan daftar pengajuan booking baru.
- [ ] **Halaman Manajemen Kamar:** Antarmuka untuk menambah/mengubah tipe kamar, mengunggah foto, menambah unit nomor kamar, dan mengganti status kamar.
- [ ] **Halaman Verifikasi Booking:** Tabel pesanan masuk dengan detail lengkap calon penghuni, tombol aksi *Approve*, *Reject*, dan tombol chat WhatsApp langsung.
- [ ] **Halaman Penghuni Aktif & Pengaturan Website:** Manajemen daftar penghuni saat ini dan form editor untuk mengubah teks landing page, nomor WA, dan aturan kos.

---

## Fase 5: Pengujian, Optimasi & Deployment (Minggu 5)
*Target: Aplikasi bebas bug, responsif di semua perangkat, dan siap digunakan secara publik.*

- [ ] **End-to-End Testing:** Uji coba skenario lengkap (Pengunjung buka web -> pilih kamar -> isi pop-up form -> dapat kode booking -> Admin login -> verifikasi data -> approve booking -> status kamar berubah di landing page).
- [ ] **Audit UI/UX & Responsivitas:** Pengecekan tampilan di ukuran layar Mobile, Tablet, dan Desktop sesuai standar `taste-skill`.
- [ ] **Optimasi Performa:** Kompresi aset gambar dan pengaturan caching API publik.
- [ ] **Production Deployment:** Konfigurasi Docker / PM2, setup SSL (HTTPS), domain, dan backup otomatis database PostgreSQL.