# SportBook - Booking Lapangan Olahraga

Sistem booking lapangan olahraga dengan Next.js App Router dan Supabase.
Pengguna memilih lapangan, tanggal, jam mulai, dan durasi. Admin mengonfirmasi
atau menolak booking dan mengelola data lapangan.

Live demo: https://sport-booking-azure.vercel.app

## Fitur

- Daftar lapangan berdasarkan jenis olahraga
- Pilihan jam 06:00 sampai 22:00 dengan slot terbooking yang ditandai
- Booking dengan durasi 1 sampai 4 jam dan total harga otomatis
- Riwayat booking pengguna
- Dashboard admin untuk konfirmasi dan penolakan booking
- Kelola lapangan: tambah, edit, hapus, upload foto
- Akses berbasis peran: admin dan pengguna

## Tech Stack

- Next.js 14 (App Router)
- React 18
- Tailwind CSS 3
- Supabase (PostgreSQL, Auth, Storage)

## Menjalankan

```bash
npm install
npm run dev
```

Buka http://localhost:3000.

## Environment Variables

Buat file `.env.local` dengan isi:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
NEXT_PUBLIC_ADMIN_EMAIL=your_admin_email
```

## Tes dan Build

```bash
npm test
npm run lint
npm run build
```

Tes memakai `node:test` bawaan Node.js dan memeriksa logika booking di
`lib/booking.js`: jam operasional, deteksi slot terbooking, jam selesai, dan
total harga. CI di `.github/workflows/ci.yml` menjalankan tes, lint, dan build
dengan environment Supabase placeholder pada setiap push dan pull request.

## Struktur

- `app/(auth)/` - halaman login dan register
- `app/(booking)/` - daftar lapangan, form booking, booking saya
- `app/admin/` - dashboard dan kelola lapangan
- `components/` - Navbar dan CourtCard
- `lib/` - klien Supabase dan logika booking
- `tests/` - tes logika booking

## License

MIT. Lihat file [LICENSE](LICENSE).
