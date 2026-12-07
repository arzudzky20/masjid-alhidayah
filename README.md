# Website Masjid Jami' Al-Hidayah

Website resmi **Masjid Jami' Al-Hidayah**, Pondok Cina, Kec. Beji, Kota Depok (`alhidayah-kapuk.id`).
Dibangun dengan **Next.js 16 (App Router)**, **TypeScript**, dan **Tailwind CSS v4**.

## Menjalankan Proyek Secara Lokal

```powershell
npm install
npm run dev
```

Buka **http://localhost:3000** di browser.

Perintah pemeriksaan kualitas sebelum rilis:

```powershell
npm run lint     # Pemeriksaan ESLint
npx tsc --noEmit # Pemeriksaan tipe TypeScript
npm run build    # Build produksi
```

## Struktur Folder (Panduan Maintenance)

```text
├── public/
│   ├── berita/          # Foto sampul & dokumentasi artikel berita
│   ├── logo/            # Logo DKM (/logo/masjid.png), TPA, dan RISALAH
│   ├── masjid/          # Foto bangunan masjid (/masjid/depan.jpg)
│   └── pengurus/        # Foto pengurus DKM & guru tetap
└── src/
    ├── app/             # Rute halaman (App Router) & API jadwal sholat
    ├── components/      # Komponen UI bersama (diimpor lewat "@/components")
    ├── data/            # Pusat seluruh data konten (diimpor lewat "@/data")
    │   ├── site.ts      # Identitas masjid, navigasi, profil, fasilitas, pengurus
    │   ├── kegiatan.ts  # Unit pembinaan & jadwal mingguan (Senin–Minggu)
    │   ├── khotib.ts    # Jadwal khotib Jum'at
    │   └── berita.ts    # Artikel berita & daftar galeri
    └── lib/
        └── date.ts      # Utilitas waktu WIB, format tanggal, & kalender Hijriyah
```

## Cara Memperbarui Konten

Selama fase front-end (sebelum terhubung ke Supabase Admin), pembaruan konten cukup dilakukan di folder `src/data/`:

- **Menambah pengurus / guru / kontak:** ubah `src/data/site.ts` dan simpan foto di `public/pengurus/`.
- **Mengubah jadwal kegiatan mingguan:** ubah `src/data/kegiatan.ts`.
- **Mengubah jadwal khotib Jum'at:** ubah `src/data/khotib.ts`.
- **Menambah berita atau foto galeri:** ubah `src/data/berita.ts` dan simpan foto di `public/berita/`.
