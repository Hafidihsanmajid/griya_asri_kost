# Engineering & UI/UX Development Rules

Dokumen ini menjadi pedoman wajib bagi pengembang maupun AI Coding Assistant selama membangun aplikasi **Griya Asri Residence**.

---

## 1. Aturan Desain UI/UX (`taste-skill` Integration)

Proyek ini menggunakan standar estetika dari `Leonxlnx/taste-skill`. Setiap komponen React yang dibuat wajib mematuhi aturan berikut:

1. **Prioritaskan Instruksi `taste-skill`:**
   * Selalu rujuk file konfigurasi skill yang telah diinstal (`npx skills add Leonxlnx/taste-skill`) sebelum membuat komponen halaman baru.
2. **Identitas Visual "Griya Asri":**
   * **Palet Warna:** Gunakan nuansa bersih, hangat, dan menenangkan. Latar belakang utama *Warm Off-White* (`#FAFAF9` / `stone-50`), teks utama *Charcoal* (`#1C1917` / `stone-900`), dan warna aksen utama *Deep Forest / Emerald* (`#14532D` / `emerald-900` atau `emerald-700`) untuk tombol aksi utama.
   * **Tipografi:** Gunakan kombinasi font modern yang tegas untuk *Heading* (misal: `Plus Jakarta Sans` atau `Inter`) dan font yang sangat mudah dibaca untuk *Body* dengan skala ukuran yang konsisten.
3. **Aturan Pop-Up Modal Pemesanan (Public Booking Modal):**
   * **Tanpa Login:** Jangan pernah menampilkan prompt login atau pendaftaran akun pada alur pemesanan pengunjung.
   * **Ergonomi Modal:** Gunakan `backdrop-blur-sm` dengan overlay gelap transparan (`bg-black/50`). Modal harus bisa ditutup via tombol `X`, tombol `ESC`, atau klik di luar area modal.
   * **Responsivitas Mobile:** Pada layar ponsel, modal harus memiliki *scroll* internal (`max-h-[90vh] overflow-y-auto`) agar seluruh field (Nama, Alamat, No. Telp, Pekerjaan, Rencana Tgl Penempatan) tetap terjangkau saat *keyboard* ponsel muncul.
   * **Validasi Real-time:** Tampilkan pesan error yang jelas dan sopan di bawah input jika format nomor telepon salah atau tanggal belum dipilih.
4. **Feedback & Micro-interactions:**
   * Gunakan *Skeleton Loader* saat memuat daftar tipe kamar dari API.
   * Nonaktifkan tombol *"Kirim Pemesanan"* (`disabled` + *loading spinner*) saat proses pengiriman data berlangsung untuk mencegah klik ganda.

---

## 2. Aturan Coding TypeScript & Frontend (ReactJS)

1. **Strict TypeScript:**
   * Dilarang keras menggunakan tipe `any`. Definisikan semua `interface` atau `type` untuk *props*, *state*, dan *API response* di dalam folder `src/types/`.
2. **Pemisahan Logika & Tampilan:**
   * Pisahkan pemanggilan API ke dalam folder `src/services/` dan bungkus dengan *custom hooks* di `src/hooks/`. Komponen UI hanya bertugas merender tampilan dan menangani interaksi pengguna.
3. **Format Mata Uang & Tanggal:**
   * Gunakan fungsi utilitas terpusat (`formatRupiah` dan `formatDateID`) menggunakan `Intl.NumberFormat('id-ID')` dan `Intl.DateTimeFormat('id-ID')`.

---

## 3. Aturan Coding Backend (NestJS)

1. **Validasi DTO Ketat:**
   * Setiap endpoint `POST`, `PUT`, dan `PATCH` wajib menggunakan kelas **DTO (Data Transfer Object)** yang dilengkapi dekorator `class-validator` (`@IsString()`, `@IsNotEmpty()`, `@IsDateString()`, `@Matches()` untuk nomor telepon).
   * Aktifkan `ValidationPipe({ whitelist: true, forbidNonWhitelisted: true })` secara global di `main.ts`.
2. **Standar Response API:**
   * Seluruh response API harus mengikuti struktur seragam menggunakan *Global Interceptor*:
     ```json
     {
       "success": true,
       "message": "Pemesanan kamar berhasil dibuat",
       "data": { ... }
     }
     ```
3. **Penanganan Error (Exception Handling):**
   * Gunakan *built-in HTTP Exceptions* milik NestJS (`BadRequestException`, `NotFoundException`, `ConflictException`, `UnauthorizedException`) dengan pesan error berbahasa Indonesia yang jelas untuk ditampilkan di UI.

---

## 4. Aturan Git & Version Control

1. **Conventional Commits:**
   * Gunakan format pesan commit yang jelas:
     * `feat:` untuk penambahan fitur baru (contoh: `feat: add public booking popup modal`)
     * `fix:` untuk perbaikan bug (contoh: `fix: prevent double booking on same room`)
     * `style:` untuk penyesuaian UI/CSS sesuai `taste-skill`
     * `docs:` untuk pembaruan dokumentasi
2. **Environment Variables:**
   * Dilarang melakukan *commit* file `.env`. Selalu sediakan file `.env.example` yang berisi daftar variabel tanpa nilai rahasia.