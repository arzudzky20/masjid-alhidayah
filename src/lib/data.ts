// Data contoh sementara. Akan diganti data dari Supabase pada fase backend.

export type Berita = {
  slug: string; judul: string; tanggal: string; kategori: string; ringkasan: string; isi: string[];
};

export const berita: Berita[] = [
  {
    slug: "menyambut-ramadhan-1448-h",
    judul: "Menyambut Ramadhan 1448 H: Persiapan Jama'ah dan Masjid",
    tanggal: "2026-12-06",
    kategori: "Ramadhan",
    ringkasan: "Pengurus DKM mengajak jama'ah mempersiapkan diri menyambut bulan suci Ramadhan.",
    isi: [
      "Bulan Ramadhan tinggal beberapa bulan lagi. Pengurus DKM Masjid Jami' Al-Hidayah mengajak seluruh jama'ah untuk mulai mempersiapkan diri, baik secara ruhani maupun jasmani.",
      "Berbagai agenda sedang disusun, di antaranya sholat tarawih berjama'ah, kajian Ramadhan, dan buka puasa bersama. Informasi lengkap akan diumumkan di website ini.",
      "(Contoh artikel. Isi asli akan diganti oleh pengurus.)",
    ],
  },
  {
    slug: "kajian-kitab-ba-da-subuh",
    judul: "Kajian Kitab Ba'da Subuh Setiap Sabtu Pagi",
    tanggal: "2026-11-28",
    kategori: "Kajian",
    ringkasan: "Kajian kitab terbuka untuk umum setiap hari Sabtu setelah sholat Subuh.",
    isi: [
      "Masjid Jami' Al-Hidayah mengadakan kajian kitab untuk umum setiap hari Sabtu pagi, ba'da Subuh sampai selesai.",
      "Seluruh masyarakat dipersilakan hadir. (Contoh artikel.)",
    ],
  },
  {
    slug: "risalah-majelis-talim-remaja",
    judul: "RISALAH: Majelis Ta'lim Remaja Masjid Al-Hidayah",
    tanggal: "2026-11-20",
    kategori: "Remaja",
    ringkasan: "Pembinaan remaja setiap malam Senin melalui majelis ta'lim RISALAH.",
    isi: [
      "RISALAH (Remaja Islam Masjid Al-Hidayah) rutin mengadakan majelis ta'lim setiap Minggu malam (malam Senin), ba'da Isya sampai selesai.",
      "Ikuti kegiatan dan rekaman kajian melalui kanal YouTube Risalah Al-Hidayah. (Contoh artikel.)",
    ],
  },
];

export const galeri = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  judul: `Foto Kegiatan ${i + 1}`,
  kategori: ["Masjid", "Kajian", "Remaja", "Kegiatan"][i % 4],
}));

export function formatTanggal(iso: string) {
  return new Intl.DateTimeFormat("id-ID", {
    weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta",
  }).format(new Date(`${iso}T12:00:00+07:00`));
}
