import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import { fasilitas, site } from "@/lib/site";

export const metadata: Metadata = { title: "Profil" };

const visi = "Menjadi masjid yang makmur, ramah bagi seluruh jama'ah, dan menjadi pusat pembinaan keimanan, ilmu, dan akhlak masyarakat sekitar.";
const misi = [
  "Menyelenggarakan ibadah dan sholat berjama'ah yang khusyuk dan tertib.",
  "Menghidupkan majelis ta'lim dan kajian kitab bagi semua kalangan.",
  "Membina generasi muda melalui kegiatan remaja masjid (RISALAH).",
  "Mempererat ukhuwah Islamiyah dan kepedulian sosial antar warga.",
  "Menyediakan fasilitas masjid yang bersih, nyaman, dan bermanfaat.",
];

export default function ProfilPage() {
  return (
    <>
      <PageHero title="Profil Masjid" subtitle={`${site.name}, ${site.address.short}`} />

      <div className="mx-auto max-w-6xl space-y-14 px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <p className="rounded-xl border border-gold-300 bg-cream px-4 py-3 text-sm text-gold-600">
          Catatan: narasi sejarah, visi, dan misi di bawah ini masih berupa draf dan akan diperbarui sesuai data resmi pengurus.
        </p>

        <section>
          <h2 className="text-2xl font-bold text-primary-800">Sejarah Singkat</h2>
          <div className="mt-4 space-y-3 leading-relaxed text-ink">
            <p>
              {site.name} berdiri di tengah permukiman warga di Jalan Kapuk, Pondok Cina, Kecamatan Beji, Kota Depok.
              Sejak awal, masjid ini hadir sebagai tempat ibadah sekaligus pusat kegiatan keagamaan dan kebersamaan warga sekitar.
            </p>
            <p>
              Seiring waktu, masjid terus berkembang. Kini masjid memiliki dua lantai, ruang serbaguna, dan berbagai
              kegiatan rutin: majelis ta&apos;lim, kajian kitab, serta pembinaan remaja melalui RISALAH.
            </p>
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl bg-primary-50 p-6">
            <h2 className="text-xl font-bold text-primary-800">Visi</h2>
            <p className="mt-3 leading-relaxed">{visi}</p>
          </div>
          <div className="rounded-2xl bg-teal-soft p-6">
            <h2 className="text-xl font-bold text-primary-800">Misi</h2>
            <ol className="mt-3 list-decimal space-y-2 pl-5">
              {misi.map((m) => <li key={m}>{m}</li>)}
            </ol>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary-800">Fasilitas</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {fasilitas.map((f) => (
              <li key={f} className="rounded-xl border border-primary-100 bg-white p-4 text-sm font-medium shadow-sm">
                <span className="mr-2 text-gold-500">✦</span>{f}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary-800">Struktur Pengurus DKM</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-primary-100 p-5 text-center">
              <div className="relative mx-auto h-32 w-32 overflow-hidden rounded-full bg-primary-100 ring-4 ring-primary-200">
                <Image src="/ketua-dkm.png" alt={site.ketua} fill sizes="128px" className="object-cover object-top" />
              </div>
              <h3 className="mt-3 font-bold">{site.ketua}</h3>
              <p className="text-sm text-muted">Ketua DKM</p>
            </div>
          </div>
          <p className="mt-3 text-sm text-muted">Pengurus lainnya akan ditambahkan setelah data lengkap diterima.</p>
        </section>
      </div>
    </>
  );
}
