import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components";
import { formatHari, jadwalMingguan, kegiatanRutin } from "@/data";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Kegiatan",
  path: "/kegiatan",
  description:
    "Jadwal kegiatan mingguan, TPA Hidayatul Aulia, majelis ta'lim, dan pembinaan remaja RISALAH di Masjid Jami' Al-Hidayah.",
});

export default function KegiatanPage() {
  const unitBerlogo = kegiatanRutin.filter((k) => k.logo);
  const majelisLainnya = kegiatanRutin.filter((k) => !k.logo);

  return (
    <>
      <PageHero
        title="Jadwal Kegiatan Mingguan"
        subtitle="Program pembinaan, TPA, dan majelis ta'lim rutin Masjid Jami' Al-Hidayah."
      />

      <div className="mx-auto max-w-6xl space-y-12 px-4 py-10 sm:space-y-16 sm:px-6 sm:py-14 lg:px-8">
        {/* Lembaga & Unit Pembinaan Berlogo */}
        <section>
          <h2 className="text-xl font-bold text-primary-800 sm:text-2xl">
            Unit Pembinaan & Majelis Rutin
          </h2>
          <p className="mt-1 text-sm text-muted">
            Program pendidikan Al-Qur&apos;an, kepemudaan, dan kajian rutin bagi
            seluruh jama&apos;ah.
          </p>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {unitBerlogo.map((k) => (
              <article
                key={k.nama}
                className="flex flex-col items-center gap-5 rounded-2xl border border-primary-100 bg-cream p-6 text-center shadow-sm sm:flex-row sm:items-start sm:text-left"
              >
                {k.logo && (
                  <div className="grid h-24 w-24 shrink-0 place-items-center rounded-2xl bg-white p-2 shadow-sm ring-1 ring-primary-100">
                    <Image
                      src={k.logo}
                      alt={`Logo ${k.nama}`}
                      width={88}
                      height={88}
                      className="h-20 w-20 object-contain"
                    />
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <span className="inline-block rounded-full bg-primary-100 px-3 py-1 text-xs font-semibold text-primary-700">
                    {k.untuk}
                  </span>
                  <h3 className="mt-2.5 text-lg font-bold text-ink">{k.nama}</h3>
                  {k.deskripsi && (
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {k.deskripsi}
                    </p>
                  )}
                  <dl className="mt-3 space-y-1 text-sm">
                    <div>
                      <dt className="inline font-semibold text-primary-800">
                        Hari:{" "}
                      </dt>
                      <dd className="inline text-ink">{formatHari(k.hari)}</dd>
                    </div>
                    <div>
                      <dt className="inline font-semibold text-primary-800">
                        Waktu:{" "}
                      </dt>
                      <dd className="inline text-ink">{k.waktu}</dd>
                    </div>
                  </dl>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {majelisLainnya.map((k) => (
              <article
                key={k.nama}
                className="rounded-2xl border border-primary-100 bg-white p-5 shadow-sm"
              >
                <span className="inline-block rounded-full bg-primary-100 px-3 py-1 text-xs font-semibold text-primary-700">
                  {k.untuk}
                </span>
                <h3 className="mt-3 text-base font-bold text-ink">{k.nama}</h3>
                {k.deskripsi && (
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {k.deskripsi}
                  </p>
                )}
                <dl className="mt-3 space-y-1 text-sm">
                  <div>
                    <dt className="inline font-semibold text-primary-800">
                      Hari:{" "}
                    </dt>
                    <dd className="inline text-muted">{formatHari(k.hari)}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-primary-800">
                      Waktu:{" "}
                    </dt>
                    <dd className="inline text-muted">{k.waktu}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </section>

        {/* Jadwal Harian Senin - Minggu */}
        <section>
          <h2 className="text-xl font-bold text-primary-800 sm:text-2xl">
            Jadwal Mingguan (Senin – Minggu)
          </h2>
          <p className="mt-1 text-sm text-muted">
            Rincian jadwal kegiatan per hari di Masjid Jami&apos; Al-Hidayah
            (WIB).
          </p>

          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {jadwalMingguan.map((j) => (
              <section
                key={j.hari}
                className="overflow-hidden rounded-2xl border border-primary-100 bg-white shadow-sm"
              >
                <header className="flex items-center justify-between bg-primary-700 px-4 py-3 text-white">
                  <h3 className="font-bold uppercase tracking-wide">{j.hari}</h3>
                  <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-xs font-medium text-primary-50">
                    {j.items.length} kegiatan
                  </span>
                </header>
                <ol className="divide-y divide-primary-100">
                  {j.items.map((item, idx) => (
                    <li
                      key={`${j.hari}-${idx}`}
                      className="flex items-start gap-3 p-4"
                    >
                      {item.logo ? (
                        <Image
                          src={item.logo}
                          alt={`Logo ${item.nama}`}
                          width={44}
                          height={44}
                          className="h-11 w-11 shrink-0 rounded-lg bg-white object-contain p-0.5 ring-1 ring-primary-100"
                        />
                      ) : (
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-cream text-sm font-bold text-gold-600 ring-1 ring-gold-300">
                          {idx + 1}
                        </span>
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold leading-snug text-ink">
                          {item.nama}
                        </p>
                        <p className="mt-1 text-xs font-medium text-primary-700">
                          {item.waktu}
                        </p>
                        <span className="mt-1.5 inline-block rounded-full bg-primary-50 px-2.5 py-0.5 text-[11px] font-semibold text-primary-700">
                          {item.untuk}
                        </span>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
