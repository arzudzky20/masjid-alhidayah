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
│   ├── galeri/          # Hasil sinkronisasi foto galeri (otomatis)
│   ├── logo/            # Logo DKM, TPA, dan RISALAH
│   ├── masjid/          # Foto bangunan masjid
│   └── pengurus/        # Foto pengurus DKM & guru tetap
├── scripts/
│   └── sync-galeri.ts   # Sinkronisasi galeri dari Google Drive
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
    │   ├── not-found.tsx # Halaman 404
    │   ├── robots.ts    # Aturan crawler
    │   └── sitemap.ts   # Sitemap otomatis
    ├── components/      # Komponen UI bersama (impor lewat "@/components")
    ├── data/            # Pusat seluruh data konten (impor lewat "@/data")
    │   ├── site.ts      # Identitas, alamat, media sosial, navigasi
    │   ├── profil.ts    # Sejarah, visi, misi, fasilitas, pengurus
    │   ├── kegiatan.ts  # Katalog kegiatan + agenda mingguan
    │   ├── khotib.ts    # Jadwal khotib Jum'at
    │   ├── berita.ts    # Artikel berita
    │   ├── galeri.ts    # Tipe & data galeri siap pakai
    │   ├── galeri-manifest.json # Hasil generate sync (jangan diedit manual)
    │   └── galeri-meta.json     # Judul, deskripsi, kredit foto (manual)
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
| Profil, visi, misi, fasilitas, pengurus | `src/data/profil.ts` |
| Nama & detail kegiatan | `src/data/kegiatan.ts` (bagian `katalog`) |
| Hari tampil kegiatan | `src/data/kegiatan.ts` (bagian `agendaMingguan`) |
| Jadwal khotib & tahun jadwal | `src/data/khotib.ts` |
| Berita baru | `src/data/berita.ts` |
| Foto galeri | Folder Google Drive, lalu jalankan `npm run sync:galeri` |
| Judul, deskripsi, kredit foto galeri | `src/data/galeri-meta.json` |

Catatan penting:

- **Jadwal kegiatan hanya disimpan sekali.** Ringkasan di Beranda dan jadwal
  per hari di halaman Kegiatan dihasilkan otomatis dari `katalog` dan
  `agendaMingguan`, sehingga tidak ada data ganda yang bisa tidak sinkron.
- **Berita diurutkan otomatis** dari tanggal terbaru. Cukup tambahkan objek
  berita; urutan tampilan tidak perlu diatur manual.
- **Tahun khotib** diatur lewat satu konstanta `TAHUN_KHOTIB`.
- Simpan gambar non-galeri di subfolder `public/` yang sesuai, lalu rujuk
  dengan path absolut, misalnya `/berita/nama-file.jpg`.
- Foto galeri tidak ditambahkan manual; kelola lewat folder Google Drive dan
  `npm run sync:galeri` (lihat bagian berikutnya).
- Gunakan foto berukuran wajar (lebar maksimal ±1600 px) agar build dan
  pengiriman gambar tetap cepat.

## Galeri dari Google Drive

Foto galeri **tidak** diambil dari folder berita. Sumbernya adalah folder Google
Drive terpisah yang disinkronkan ke `public/galeri/` dan
`src/data/galeri-manifest.json`.

### 1. Siapkan Google Drive

1. Aktifkan **Google Drive API** di Google Cloud Console.
2. Buat **Service Account**, lalu buat key JSON. Simpan sebagai
   `google-drive-credentials.json` di root project (sudah di-`.gitignore`).
3. Bagikan folder root galeri ke email service account (lihat `client_email`
   di file JSON) sebagai **Viewer**.

Struktur folder:

```text
Galeri Masjid (folder root)
├── Masjid/              → kategori "Masjid"
├── Kegiatan/            → kategori "Kegiatan"
│   └── Maulid 1448/     → subfolder tetap dipertahankan
└── Pengurus/            → kategori "Pengurus"
```

Folder tingkat pertama menjadi kategori. Subfolder di dalamnya tetap
dipertahankan di URL. Foto yang diletakkan langsung di root masuk kategori
`Lainnya`.

### 2. Konfigurasi

Salin `.env.example` menjadi `.env.local`, lalu isi:

```dotenv
GOOGLE_DRIVE_FOLDER_ID=ID_FOLDER_ROOT
GOOGLE_DRIVE_CREDENTIALS_FILE=google-drive-credentials.json
```

`GOOGLE_DRIVE_FOLDER_ID` boleh berupa ID atau URL folder Drive. Untuk CI,
`GOOGLE_DRIVE_CREDENTIALS` juga bisa diisi JSON service account secara langsung.

### 3. Jalankan sinkronisasi

```powershell
npm run sync:galeri              # tambah/update foto
npm run sync:galeri -- --clean   # sekaligus hapus file lama yang tidak dipakai
npm run sync:galeri -- --force   # unduh ulang semua foto
```

Script juga berjalan otomatis sebelum `npm run dev` dan `npm run build`. Bila
konfigurasi Drive belum diisi, langkah ini dilewati dan manifest yang sudah ada
tetap dipakai, jadi build tidak gagal.

### 4. Hasil dan caption

- Semua foto dikonversi ke **WebP**, diputar sesuai EXIF, dan dibatasi maksimal
  **2000 px** (bisa diubah lewat `GALERI_MAX_WIDTH` / `GALERI_QUALITY`). Setelah
  mengubah nilai tersebut, jalankan `npm run sync:galeri -- --force` agar semua
  foto diproses ulang.
- Folder `public/galeri/` dan manifest ikut di-commit agar hasil build tetap
  memiliki foto meskipun sinkronisasi tidak berjalan di server build.
- Manifest awal berisi satu foto placeholder di
  `public/galeri/masjid/depan.webp`; foto ini diganti saat sinkronisasi pertama.
- `src/data/galeri-manifest.json` adalah hasil generate. Jangan diedit manual.
- Untuk caption, buka manifest, salin `id` foto, lalu tambahkan entri di
  `src/data/galeri-meta.json`:

```json
{
  "kategoriOrder": ["Masjid", "Kegiatan", "Pengurus"],
  "items": {
    "kegiatan-maulid-1448-foto-1": {
      "judul": "Peringatan Maulid Nabi 1448 H",
      "deskripsi": "Jamaah mengikuti pembacaan maulid di masjid.",
      "kredit": "Dokumentasi DKM Al-Hidayah",
      "tanggal": "2026-08-24"
    }
  }
}
```

`kategoriOrder` mengatur urutan tombol filter. Gunakan
`npm run sync:galeri -- --local "path"` untuk menguji script tanpa credential
Drive.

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
