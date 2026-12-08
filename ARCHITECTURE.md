# System Architecture Document

**Proyek:** Griya Asri Residence  
**Tech Stack:** TypeScript, React.js (Vite), NestJS, PostgreSQL, Prisma ORM  

---

## 1. Gambaran Umum Arsitektur

Aplikasi menggunakan arsitektur **Decoupled Client-Server (Monorepo / Multi-package)** dengan komunikasi berbasis **RESTful API (JSON)** dan bahasa **TypeScript** di seluruh lapisan untuk menjamin konsistensi tipe data (*end-to-end type safety*).

```text
+-------------------------------------------------------------------+
|                        CLIENT (FRONTEND)                          |
|  React.js + TypeScript + Vite + Tailwind CSS + Taste-Skill UI     |
|                                                                   |
|  [ Public Portal (No Auth) ]      [ Admin Dashboard (JWT Auth) ]  |
|   - Landing Page                   - Login & Overview Stats       |
|   - Room Catalog & Filter          - Room & Type Management       |
|   - Pop-up Booking Modal           - Booking Approval & Tenants   |
+---------------------------------+---------------------------------+
                                  | HTTPS / REST API (JSON)
                                  v
+-------------------------------------------------------------------+
|                        SERVER (BACKEND)                           |
|                  NestJS + TypeScript + Swagger                    |
|                                                                   |
|  [ Public Controllers ]           [ Admin Controllers ]           |
|   - Rate Limiter Guard             - JwtAuthGuard                 |
|   - DTO Validation                 - File Upload (Multer)         |
+---------------------------------+---------------------------------+
                                  | Prisma ORM
                                  v
+-------------------------------------------------------------------+
|                       DATABASE & STORAGE                          |
|       PostgreSQL (Relational Data)  +  Local/Cloud Storage        |
+-------------------------------------------------------------------+
```

---

## 2. Struktur Direktori Proyek (Monorepo)

```text
griya-asri-residence/
├── apps/
│   ├── backend/                  # Aplikasi NestJS
│   │   ├── prisma/
│   │   │   ├── schema.prisma     # Definisi skema database PostgreSQL
│   │   │   └── seed.ts           # Data awal (Akun Admin & Tipe Kamar contoh)
│   │   ├── src/
│   │   │   ├── common/           # Guards, Decorators, Filters, Interceptors
│   │   │   ├── modules/
│   │   │   │   ├── auth/         # Autentikasi JWT Admin
│   │   │   │   ├── rooms/        # CRUD Tipe Kamar & Unit Kamar
│   │   │   │   ├── bookings/     # Endpoint Booking Publik & Approval Admin
│   │   │   │   ├── tenants/      # Manajemen Penghuni Aktif
│   │   │   │   └── configs/      # Pengaturan Konten Website
│   │   │   ├── app.module.ts
│   │   │   └── main.ts
│   │   └── uploads/              # Penyimpanan foto kamar (jika lokal)
│   │
│   └── frontend/                 # Aplikasi ReactJS (Vite)
│       ├── src/
│       │   ├── assets/           # Gambar statis & ikon
│       │   ├── components/
│       │   │   ├── ui/           # Komponen dasar (Modal, Button, Input, Badge)
│       │   │   ├── public/       # Hero, RoomCard, BookingModal, Navbar
│       │   │   └── admin/        # Sidebar, StatCard, RoomForm, BookingTable
│       │   ├── hooks/            # Custom React Hooks (useRooms, useBooking)
│       │   ├── layouts/          # PublicLayout & AdminLayout
│       │   ├── pages/
│       │   │   ├── public/       # HomePage, RoomDetailPage
│       │   │   └── admin/        # LoginPage, DashboardPage, RoomsPage, BookingsPage, SettingsPage
│       │   ├── services/         # Konfigurasi Axios / API Client
│       │   ├── types/            # TypeScript Interfaces & DTO Types
│       │   └── App.tsx
│       └── tailwind.config.js
│
├── .cursor/rules/                # Aturan dari npx skills add Leonxlnx/taste-skill
├── prd.md
├── architecture.md
├── rules.md
└── roadmap.md
```

---

## 3. Desain Database (PostgreSQL & Prisma Schema)

```prisma
enum RoomStatus {
  AVAILABLE
  BOOKED
  OCCUPIED
  MAINTENANCE
}

enum BookingStatus {
  PENDING
  APPROVED
  REJECTED
  CANCELLED
}

model User {
  id           String   @id @default(uuid())
  name         String
  email        String   @unique
  passwordHash String
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt
}

model RoomType {
  id           String      @id @default(uuid())
  name         String      // Contoh: Standard, Deluxe, VIP
  slug         String      @unique
  description  String      @db.Text
  priceMonthly Int         // Harga dalam Rupiah (contoh: 1500000)
  size         String      // Contoh: "3x4 meter"
  facilities   Json        // Array string: ["AC", "Kamar Mandi Dalam", "Kasur Queen"]
  images       RoomImage[]
  rooms        Room[]
  createdAt    DateTime    @default(now())
  updatedAt    DateTime    @updatedAt
}

model RoomImage {
  id         String   @id @default(uuid())
  roomTypeId String
  roomType   RoomType @relation(fields: [roomTypeId], references: [id], onDelete: Cascade)
  imageUrl   String
  isPrimary  Boolean  @default(false)
}

model Room {
  id         String     @id @default(uuid())
  roomTypeId String
  roomType   RoomType   @relation(fields: [roomTypeId], references: [id], onDelete: Restrict)
  roomNumber String     @unique // Contoh: "A-01", "B-12"
  floor      Int        @default(1)
  status     RoomStatus @default(AVAILABLE)
  notes      String?
  bookings   Booking[]
  tenant     Tenant?
  createdAt  DateTime   @default(now())
  updatedAt  DateTime   @updatedAt
}

model Booking {
  id              String        @id @default(uuid())
  bookingCode     String        @unique // Contoh: "GAR-20261208-001"
  roomId          String
  room            Room          @relation(fields: [roomId], references: [id])
  guestName       String
  guestAddress    String        @db.Text
  guestPhone      String
  guestOccupation String
  moveInDate      DateTime
  status          BookingStatus @default(PENDING)
  adminNotes      String?
  tenant          Tenant?
  createdAt       DateTime      @default(now())
  updatedAt       DateTime      @updatedAt
}

model Tenant {
  id          String    @id @default(uuid())
  bookingId   String?   @unique
  booking     Booking?  @relation(fields: [bookingId], references: [id])
  roomId      String    @unique
  room        Room      @relation(fields: [roomId], references: [id])
  fullName    String
  address     String    @db.Text
  phone       String
  occupation  String
  startDate   DateTime
  nextDueDate DateTime
  isActive    Boolean   @default(true)
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt
}

model SiteConfig {
  id        String   @id @default(uuid())
  key       String   @unique // Contoh: "whatsapp_number", "kos_rules", "hero_title"
  value     String   @db.Text
  updatedAt DateTime @updatedAt
}
```

---

## 4. Spesifikasi API Endpoints (RESTful)

### A. Public Endpoints (Tanpa Autentikasi)
* `GET /api/public/configs` — Mengambil konfigurasi situs (judul hero, no WA, peraturan kos).
* `GET /api/public/room-types` — Mengambil semua tipe kamar beserta jumlah unit yang `AVAILABLE`.
* `GET /api/public/rooms/available` — Mengambil daftar unit kamar tersedia (bisa difilter per `roomTypeId`).
* `POST /api/public/bookings` — Mengirim form pemesanan kamar dari pop-up modal *(Dilengkapi Rate Limiter)*.

### B. Auth Endpoints
* `POST /api/auth/login` — Login admin dan mendapatkan `access_token` (JWT).
* `GET /api/auth/profile` — Mendapatkan data admin yang sedang login.

### C. Admin Endpoints (Wajib Header `Authorization: Bearer <token>`)
* `GET /api/admin/dashboard/stats` — Statistik okupansi kamar & ringkasan booking pending.
* `CRUD /api/admin/room-types` — Kelola tipe kamar & upload foto kamar.
* `CRUD /api/admin/rooms` — Kelola unit kamar & ubah status kamar.
* `GET /api/admin/bookings` — Melihat seluruh daftar pesanan masuk.
* `PATCH /api/admin/bookings/:id/approve` — Menyetujui pesanan & memindahkan data ke tabel `Tenant`.
* `PATCH /api/admin/bookings/:id/reject` — Menolak pesanan.
* `CRUD /api/admin/tenants` — Kelola data penghuni aktif.
* `PUT /api/admin/configs` — Memperbarui konfigurasi website.

---

## 5. Alur Keamanan & Transaksi Data

1. **Transaksi Atomik pada Booking (`prisma.$transaction`):**
   * Saat pengunjung mengirim form pada *pop-up*, backend mengecek apakah `roomId` masih berstatus `AVAILABLE`. Jika ya, backend membuat data `Booking` dengan status `PENDING` dan mengubah status `Room` menjadi `BOOKED` dalam satu transaksi atomik agar tidak terjadi *double booking* pada kamar yang sama.
2. **Proteksi Anti-Spam:**
   * Endpoint `POST /api/public/bookings` dibatasi maksimal 5 permintaan per 10 menit per alamat IP menggunakan `@nestjs/throttler`.