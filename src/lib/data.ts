// Data contoh sementara. Akan diganti data dari Supabase pada fase backend.

export type Berita = {
  slug: string; judul: string; tanggal: string; kategori: string; ringkasan: string; isi: string[];
  sumber?: { nama: string; url: string };
};

export const berita: Berita[] = [
  {
    slug: "khitanan-massal-fkm-ui-pondok-cina",
    judul: "FKM UI Berkolaborasi dalam Khitanan Massal di Kelurahan Pondok Cina",
    tanggal: "2026-07-05",
    kategori: "Sosial",
    ringkasan: "FKM UI bersama pengurus RT 04 RW 09 Pondok Cina menggelar khitanan massal gratis, dihadiri tokoh masyarakat dan pengurus DKM sekitar.",
    isi: [
      "Fakultas Kesehatan Masyarakat Universitas Indonesia (FKM UI) berkolaborasi dengan Pengurus RT 04 RW 09 Kelurahan Pondok Cina menyelenggarakan khitanan massal gratis pada 5 Juli 2026. Kegiatan ini digelar dalam rangka Dies Natalis FKM UI ke-61 dan sebagai wujud pengabdian kepada masyarakat sekitar kampus.",
      "Dekan FKM UI, Prof. Dr. Indri Hapsari Susilowati, hadir bersama jajaran kerja sama dan ventura fakultas. Beliau menegaskan bahwa pengabdian kepada masyarakat tidak hanya melalui program besar, tetapi juga kegiatan sederhana yang menjawab kebutuhan nyata warga, serta menekankan manfaat khitan bagi kebersihan diri dan kesehatan anak.",
      "Acara ini turut dihadiri sejumlah tokoh masyarakat dan pengurus masjid di sekitar Pondok Cina, termasuk perwakilan DKM Masjid Al Hidayah. Selain khitan, rangkaian acara juga diisi dengan mendongeng dan cek kesehatan gratis bagi warga.",
      "Ringkasan ini disusun dari artikel asli di situs FKM UI. Baca selengkapnya melalui tautan sumber di bawah.",
    ],
    sumber: {
      nama: "fkm.ui.ac.id (penulis: Wulan Rindra)",
      url: "https://fkm.ui.ac.id/dekatkan-pengabdian-masyarakat-kepada-warga-sekitar-fkm-ui-berkolaborasi-dalam-khitanan-massal-di-kelurahan-pondok-cina/",
    },
  },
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
