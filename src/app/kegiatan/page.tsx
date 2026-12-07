import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { kegiatanRutin } from "@/lib/site";

export const metadata: Metadata = { title: "Kegiatan" };

export default function KegiatanPage() {
  return (
    <>
      <PageHero title="Kegiatan Masjid" subtitle="Kegiatan rutin yang terbuka untuk jama'ah." />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid gap-4 md:grid-cols-2">
          {kegiatanRutin.map((k) => (
            <article key={k.nama} className="rounded-2xl border border-primary-100 bg-cream p-6">
              <span className="rounded-full bg-primary-100 px-3 py-1 text-xs font-semibold text-primary-700">{k.untuk}</span>
              <h2 className="mt-3 text-lg font-bold">{k.nama}</h2>
              <dl className="mt-3 space-y-1 text-sm">
                <div><dt className="inline font-semibold">Hari: </dt><dd className="inline text-muted">{k.hari}</dd></div>
                <div><dt className="inline font-semibold">Waktu: </dt><dd className="inline text-muted">{k.waktu}</dd></div>
              </dl>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
