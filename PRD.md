# Product Requirements Document (PRD)

**Nama Proyek:** Griya Asri Residence - Web Management & Booking System  
**Versi:** 1.2  
**Tanggal:** 8 Desember 2026  
**Status:** Final Draft / Ready for Development  

---

## 1. Ringkasan Eksekutif (Executive Summary)

**Griya Asri Residence** adalah platform aplikasi berbasis web untuk mengelola properti kos campur secara modern dan terpusat. Sistem ini terbagi menjadi dua antarmuka utama:

1. **Portal Publik (Pencari Kos - Tanpa Login):** Memungkinkan calon penghuni menjelajahi fasilitas kos, melihat tipe dan ketersediaan kamar secara *real-time* tanpa registrasi/login, serta mengajukan pemesanan kamar melalui jendela *pop-up modal*.
2. **Dashboard Admin (Pengelola Kos):** Memberikan kendali penuh kepada pemilik/admin untuk memantau okupansi, mengelola tipe & unit kamar, memverifikasi pesanan masuk, mendata penghuni aktif, dan mengatur konten dinamis website.

---

## 2. Tujuan & Sasaran Produk (Goals & Objectives)

* **Zero-Friction Booking:** Menghilangkan proses pembuatan akun bagi pengunjung agar tingkat konversi pemesanan kamar lebih tinggi.
* **Transparansi & Akurasi Data:** Menampilkan ketersediaan kamar, fasilitas, dan harga secara akurat agar mengurangi pertanyaan berulang ke admin.
* **Sentralisasi Operasional:** Menggantikan pencatatan manual dengan sistem basis data PostgreSQL yang terstruktur.
* **Kualitas Antarmuka Tinggi:** Menerapkan standar desain modern dari `taste-skill` (`Leonxlnx/taste-skill`) untuk meningkatkan kepercayaan calon penghuni.

---

## 3. Target Pengguna (User Personas)

1. **Pencari Kos / Calon Penghuni (Public Guest):**
   * Mahasiswa, pekerja kantoran, atau pasangan sah (sesuai aturan kos campur).
   * Ingin melihat foto kamar, harga, dan langsung mengisi form booking tanpa perlu *login*.
2. **Admin / Pemilik Kos (Super Admin):**
   * Pengelola Griya Asri Residence yang membutuhkan akses cepat untuk menyetujui/menolak booking, memperbarui status kamar, dan mengubah informasi profil kos.

---

## 4. Spesifikasi Fitur (Functional Requirements)

### A. Portal Publik (Akses Tanpa Login)
1. **Landing Page & Informasi Properti:**
   * *Hero section* dengan visual utama Griya Asri Residence dan tombol *Call-to-Action* (CTA) "Lihat Kamar".
   * Bagian fasilitas umum (Wi-Fi kecepatan tinggi, parkir motor/mobil, dapur bersama, CCTV 24 jam, area jemur).
   * Informasi lokasi (integrasi Google Maps) dan peraturan kos campur.
2. **Katalog & Filter Tipe Kamar:**
   * Menampilkan daftar tipe kamar (contoh: *Standard*, *Deluxe*, *VIP*) beserta jumlah unit yang masih tersedia.
   * Filter interaktif berdasarkan Tipe Kamar, Rentang Harga, dan Status Ketersediaan (*Tersedia* / *Penuh*).
   * Modal/halaman detail tipe kamar (galeri foto, ukuran ruangan, fasilitas khusus kamar).
3. **Pop-Up Form Pemesanan Kamar (Booking Modal):**
   * Terbuka otomatis saat pengunjung menekan tombol **"Pilih Kamar"** atau **"Pesan Kamar"** tanpa pindah halaman dan tanpa *login*.
   * **Input Field Wajib:**
     * **Nama Lengkap** (`string`)
     * **Alamat Asal** (`text`)
     * **Nomor Telepon / WhatsApp** (`string`, validasi format nomor Indonesia)
     * **Pekerjaan** (`string` / pilihan: Mahasiswa, Karyawan Swasta, PNS/BUMN, Wiraswasta, Lainnya)
     * **Rencana Tanggal Penempatan Kamar** (`date`, minimal tanggal hari ini)
   * **Konfirmasi Instan:** Menampilkan *Kode Booking* unik setelah form dikirim, disertai tombol langsung menuju WhatsApp Admin dengan format pesan otomatis.

### B. Dashboard Admin (Terproteksi Login)
1. **Autentikasi Admin:** Halaman login khusus (`/admin/login`) menggunakan Email & Password.
2. **Dashboard Ringkasan:** Kartu statistik (Total Kamar, Terisi, Dipesan, Tersedia, Perbaikan) dan tabel pesanan terbaru yang menunggu konfirmasi.
3. **Manajemen Tipe & Unit Kamar (CRUD):**
   * Mengelola kategori tipe kamar (nama, harga bulanan, ukuran, fasilitas, foto).
   * Mengelola unit fisik kamar (nomor kamar, lantai, status kamar).
4. **Manajemen Pemesanan (Booking Approval):**
   * Melihat detail data pengajuan dari *pop-up* publik (Nama, Alamat, No. Telp, Pekerjaan, Rencana Tanggal Masuk).
   * Aksi **Setujui (Approve):** Mengubah status booking menjadi `APPROVED`, status kamar menjadi `OCCUPIED` (atau `BOOKED`), dan otomatis membuat data penghuni baru.
   * Aksi **Tolak (Reject):** Mengubah status booking menjadi `REJECTED` dan mengembalikan status kamar menjadi `AVAILABLE`.
5. **Direktori Penghuni Aktif:** Daftar penghuni saat ini, tanggal mulai sewa, dan tanggal jatuh tempo berikutnya.
6. **Konfigurasi Website (CMS):** Mengatur teks profil kos, nomor WhatsApp admin, informasi rekening pembayaran, dan peraturan kos.

---

## 5. Kriteria Keberhasilan (Acceptance Criteria)

* Pengunjung dapat membuka website, memilih tipe kamar, mengisi form pada *pop-up*, dan mendapatkan kode booking dalam waktu kurang dari 2 menit tanpa login.
* Data yang dikirim pengunjung langsung muncul di halaman Dashboard Admin secara akurat.
* Admin dapat mengubah harga, foto kamar, dan teks informasi landing page tanpa menyentuh kode program.