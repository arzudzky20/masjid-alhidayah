# Website Masjid Jami' Al-Hidayah

Website resmi **Masjid Jami' Al-Hidayah**, Pondok Cina, Kec. Beji, Kota Depok
(`alhidayah-kapuk.id`). Dibangun dengan **Next.js 16 (App Router)**,
**TypeScript**, dan **Tailwind CSS v4**.

## Menjalankan Proyek Secara Lokal

Prasyarat: **Node.js 20.9 atau lebih baru**.

```powershell
npm install
npm run dev
```

Buka **http://localhost:3000** di browser.

## Perintah Pemeriksaan Kualitas

```powershell
npm run lint       # Pemeriksaan ESLint
npm run typecheck  # Pemeriksaan tipe TypeScript
npm run build      # Build produksi
npm run check      # Jalankan lint + typecheck + build sekaligus
```

Jalankan `npm run check` sebelum melakukan commit atau rilis.

## Struktur Folder (Panduan Maintenance)

```text
├── public/
│   ├── berita/          # Foto sampul & dokumentasi artikel berita
│   ├── logo/            # Logo DKM, TPA, dan RISALAH
│   ├── masjid/          # Foto bangunan masjid
│   └── pengurus/        # Foto pengurus DKM & guru tetap
└── src/
    ├── app/             # Rute halaman (App Router)
    │   ├── api/         # API internal (jadwal sholat)
    │   ├── berita/      # Daftar & detail berita
    │   ├── galeri/      # Galeri foto & video
    │   ├── kegiatan/    # Jadwal kegiatan mingguan
    │   ├── khotib/      # Jadwal khotib Jum'at
    │   ├── kontak/      # Kontak & lokasi
    │   ├── profil/      # Profil, visi-misi, pengurus
    │   ├── error.tsx    # Halaman fallback saat terjadi error
    │   ├── not-found.tsx# Halaman 404
    │   ├── robots.ts    # Aturan crawler
    │   └── sitemap.ts   # Sitemap otomatis
    ├── components/      # Komponen UI bersama (impor lewat "@/components")
    ├── data/            # Pusat seluruh data konten (impor lewat "@/data")
    │   ├── site.ts      # Identitas, navigasi, profil, fasilitas, pengurus
    │   ├── kegiatan.ts  # Katalog kegiatan + agenda mingguan
    │   ├── khotib.ts    # Jadwal khotib Jum'at
    │   └── berita.ts    # Artikel berita + daftar galeri
    └── lib/
        ├── date.ts      # Utilitas WIB, format tanggal, kalender Hijriyah
        └── metadata.ts  # Helper metadata SEO/Open Graph halaman
```

## Cara Memperbarui Konten

Selama fase front-end (sebelum terhubung ke Supabase Admin), pembaruan konten
cukup dilakukan di folder `src/data/`:

| Konten | Berkas yang diubah |
| --- | --- |
| Identitas, alamat, media sosial, navigasi | `src/data/site.ts` |
| Profil, visi, misi, fasilitas, pengurus | `src/data/site.ts` |
| Nama & detail kegiatan | `src/data/kegiatan.ts` (bagian `katalog`) |
| Hari tampil kegiatan | `src/data/kegiatan.ts` (bagian `agendaMingguan`) |
| Jadwal khotib & tahun jadwal | `src/data/khotib.ts` |
| Berita baru | `src/data/berita.ts` |
| Foto galeri | `src/data/berita.ts` (bagian `galeri`) |

Catatan penting:

- **Jadwal kegiatan hanya disimpan sekali.** Ringkasan di Beranda dan jadwal
  per hari di halaman Kegiatan dihasilkan otomatis dari `katalog` dan
  `agendaMingguan`, sehingga tidak ada data ganda yang bisa tidak sinkron.
- **Berita diurutkan otomatis** dari tanggal terbaru. Cukup tambahkan objek
  berita; urutan tampilan tidak perlu diatur manual.
- **Tahun khotib** diatur lewat satu konstanta `TAHUN_KHOTIB`.
- Simpan gambar di subfolder `public/` yang sesuai, lalu rujuk dengan path
  absolut, misalnya `/berita/nama-file.jpg`.
- Gunakan foto berukuran wajar (lebar maksimal ±1600 px) agar build dan
  pengiriman gambar tetap cepat.

## SEO dan Metadata

- `metadataBase`, metadata default, dan Open Graph diatur di `src/app/layout.tsx`.
- Metadata per halaman menggunakan helper `createPageMetadata` dari
  `src/lib/metadata.ts` agar canonical, Open Graph, dan Twitter Card konsisten.
- `src/app/sitemap.ts` dan `src/app/robots.ts` dibuat otomatis saat build.
- Domain utama diatur sekali di `site.url` (`src/data/site.ts`). Ubah nilai itu
  bila domain produksi berubah.

## API Jadwal Sholat

`GET /api/jadwal-sholat?tanggal=YYYY-MM-DD` mengambil jadwal Kota Depok dari
API MyQuran (sumber data Kemenag RI), memvalidasi format tanggal, lalu
menyimpannya di cache. Komponen `PrayerTimes` menampilkan jadwal hari ini,
hitung mundur sholat berikutnya, dan tanggal Hijriyah. Jika API eksternal gagal,
halaman menampilkan pesan fallback dan dapat dimuat ulang.

## Checklist Sebelum Rilis

1. Jalankan `npm run check` dan pastikan seluruh pemeriksaan lolos.
2. Periksa tautan eksternal, foto, dan jadwal yang baru diubah.
3. Pastikan `site.url` sesuai domain produksi.
4. Build produksi dengan `npm run build`, lalu jalankan `npm run start`.
