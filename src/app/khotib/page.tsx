import type { Metadata } from "next";
import { PageHero } from "@/components";
import { BULAN_ID, TAHUN_KHOTIB, jadwalKhotib } from "@/data";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: `Jadwal Khotib Jum'at ${TAHUN_KHOTIB}`,
  path: "/khotib",
  description: `Daftar khotib sholat Jum'at Masjid Jami' Al-Hidayah sepanjang tahun ${TAHUN_KHOTIB}.`,
});

export default function KhotibPage() {
  const perBulan = BULAN_ID.map((nama, i) => ({
    nama,
    items: jadwalKhotib.filter(
      (k) => Number(k.tanggal.slice(5, 7)) === i + 1,
    ),
  })).filter((bulan) => bulan.items.length > 0);

  return (
    <>
      <PageHero
        title={`Jadwal Khotib Jum'at ${TAHUN_KHOTIB}`}
        subtitle={`Daftar khotib sholat Jum'at Masjid Jami' Al-Hidayah sepanjang tahun ${TAHUN_KHOTIB}.`}
      />
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <p className="mb-8 rounded-xl border border-gold-300 bg-cream px-4 py-3 text-sm text-gold-600">
          Jadwal dapat berubah sewaktu-waktu sesuai kebijakan pengurus DKM.
        </p>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {perBulan.map((b) => (
            <section
              key={b.nama}
              className="overflow-hidden rounded-2xl border border-primary-100 bg-white shadow-sm"
            >
              <h2 className="bg-primary-700 px-4 py-3 font-bold text-white">
                {b.nama} {TAHUN_KHOTIB}
              </h2>
              <ul className="divide-y divide-primary-100 text-sm">
                {b.items.map((k) => (
                  <li key={k.tanggal} className="flex gap-3 px-4 py-3">
                    <span className="w-8 shrink-0 text-center text-lg font-bold text-gold-600">
                      {Number(k.tanggal.slice(8))}
                    </span>
                    <span className="font-medium">{k.khotib}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
