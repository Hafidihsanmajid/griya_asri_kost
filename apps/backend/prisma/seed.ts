import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import * as bcrypt from 'bcrypt';
import { PrismaClient, RoomStatus } from '../src/generated/prisma/client.js';

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error('DATABASE_URL environment variable is required for seeding.');
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

async function main(): Promise<void> {
  const adminName = process.env.SEED_ADMIN_NAME ?? 'Admin Griya Asri';
  const adminEmail = process.env.SEED_ADMIN_EMAIL ?? 'admin@griyaasri.id';
  const adminPassword =
    process.env.SEED_ADMIN_PASSWORD ?? 'AdminGriyaAsri2026!';

  const passwordHash = await bcrypt.hash(adminPassword, 10);

  const admin = await prisma.user.upsert({
    where: { email: adminEmail },
    update: { name: adminName },
    create: {
      name: adminName,
      email: adminEmail,
      passwordHash,
    },
  });

  console.log(`Seeded Super Admin: ${admin.email}`);

  const defaultConfigs: Array<{ key: string; value: string }> = [
    {
      key: 'hero_title',
      value: 'Hunian Kos Campur Nyaman, Bersih, dan Strategis',
    },
    {
      key: 'hero_subtitle',
      value:
        'Griya Asri Residence menyediakan kamar siap huni dengan fasilitas modern, keamanan CCTV 24 jam, dan pemesanan kamar langsung tanpa login.',
    },
    {
      key: 'whatsapp_number',
      value: '6281234567890',
    },
    {
      key: 'payment_account',
      value: 'BCA 1234567890 a.n. Pengelola Griya Asri Residence',
    },
    {
      key: 'location_address',
      value: 'Jl. Griya Asri, Lowokwaru, Kota Malang',
    },
    {
      key: 'kos_rules',
      value: JSON.stringify([
        'Kos campur tertib dan aman; tamu lawan jenis hanya diperbolehkan di area ruang tamu hingga pukul 21.00 WIB.',
        'Pasangan suami istri yang menyewa kamar wajib melampirkan fotokopi buku nikah yang sah.',
        'Dilarang membawa barang terlarang, minuman keras, serta dilarang merokok di dalam kamar.',
        'Menjaga kebersihan area bersama (dapur bersama, parkir, dan area jemur) serta ketenangan setelah pukul 22.00 WIB.',
      ]),
    },
  ];

  for (const config of defaultConfigs) {
    await prisma.siteConfig.upsert({
      where: { key: config.key },
      update: { value: config.value },
      create: config,
    });
  }

  console.log(`Seeded ${defaultConfigs.length} default site configs.`);

  const roomTypeSeeds = [
    {
      name: 'Standard',
      slug: 'standard',
      description:
        'Kamar fungsional dengan pencahayaan alami, cocok untuk mahasiswa atau pekerja kantoran yang mengutamakan kenyamanan dan efisiensi biaya.',
      priceMonthly: 1200000,
      size: '3x3 meter',
      facilities: [
        'Kasur Single',
        'Lemari Pakaian',
        'Meja Belajar & Kursi',
        'Exhaust / Kipas Angin',
        'Wi-Fi Kecepatan Tinggi',
        'Akses Dapur Bersama',
      ],
      imageUrl: '/uploads/sample-standard.jpg',
      rooms: [
        { roomNumber: 'A-01', floor: 1, status: RoomStatus.AVAILABLE },
        { roomNumber: 'A-02', floor: 1, status: RoomStatus.AVAILABLE },
        { roomNumber: 'A-03', floor: 1, status: RoomStatus.AVAILABLE },
      ],
    },
    {
      name: 'Deluxe',
      slug: 'deluxe',
      description:
        'Kamar lebih luas dilengkapi AC dan kamar mandi dalam dengan air panas, memberikan privasi dan kenyamanan maksimal untuk aktivitas harian.',
      priceMonthly: 1750000,
      size: '3x4 meter',
      facilities: [
        'AC',
        'Kamar Mandi Dalam',
        'Water Heater',
        'Kasur Queen',
        'Lemari Pakaian',
        'Meja Kerja & Kursi Ergonomis',
        'Wi-Fi Kecepatan Tinggi',
      ],
      imageUrl: '/uploads/sample-deluxe.jpg',
      rooms: [
        { roomNumber: 'B-01', floor: 2, status: RoomStatus.AVAILABLE },
        { roomNumber: 'B-02', floor: 2, status: RoomStatus.AVAILABLE },
        { roomNumber: 'B-03', floor: 2, status: RoomStatus.AVAILABLE },
      ],
    },
    {
      name: 'VIP',
      slug: 'vip',
      description:
        'Unit eksklusif terluas dengan fasilitas setara apartemen studio: Smart TV, kulkas mini, area santai, dan balkon pribadi.',
      priceMonthly: 2400000,
      size: '4x5 meter',
      facilities: [
        'AC',
        'Kamar Mandi Dalam + Water Heater',
        'Smart TV 32 Inch',
        'Kulkas Mini',
        'Kasur King',
        'Sofa Santai',
        'Meja Kerja Luas',
        'Balkon Pribadi',
        'Wi-Fi Prioritas',
      ],
      imageUrl: '/uploads/sample-vip.jpg',
      rooms: [
        { roomNumber: 'C-01', floor: 3, status: RoomStatus.AVAILABLE },
        { roomNumber: 'C-02', floor: 3, status: RoomStatus.AVAILABLE },
      ],
    },
  ];

  for (const rt of roomTypeSeeds) {
    const roomType = await prisma.roomType.upsert({
      where: { slug: rt.slug },
      update: {
        name: rt.name,
        description: rt.description,
        priceMonthly: rt.priceMonthly,
        size: rt.size,
        facilities: rt.facilities,
      },
      create: {
        name: rt.name,
        slug: rt.slug,
        description: rt.description,
        priceMonthly: rt.priceMonthly,
        size: rt.size,
        facilities: rt.facilities,
      },
    });

    const existingImages = await prisma.roomImage.count({
      where: { roomTypeId: roomType.id },
    });
    if (existingImages === 0) {
      await prisma.roomImage.create({
        data: {
          roomTypeId: roomType.id,
          imageUrl: rt.imageUrl,
          isPrimary: true,
        },
      });
    }

    for (const unit of rt.rooms) {
      await prisma.room.upsert({
        where: { roomNumber: unit.roomNumber },
        update: {
          roomTypeId: roomType.id,
          floor: unit.floor,
        },
        create: {
          roomTypeId: roomType.id,
          roomNumber: unit.roomNumber,
          floor: unit.floor,
          status: unit.status,
        },
      });
    }
  }

  console.log('Seeded 3 room types (Standard, Deluxe, VIP) with sample units.');
}

main()
  .catch((error) => {
    console.error('Database seeding failed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
