import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PrayerTimes } from "@/components";
import { berita, fasilitas, formatHari, kegiatanRutin, site } from "@/data";
import { formatTanggal } from "@/lib/date";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: site.name,
  path: "/",
  description: site.description,
});

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-primary-900 text-white">
        <Image
          src={site.heroImage}
          alt={`Tampak depan ${site.name}`}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[35%_center] sm:object-center"
        />
        <div className="absolute inset-0 bg-linear-to-b from-primary-950/85 via-primary-900/75 to-primary-900/80 sm:bg-linear-to-r sm:from-primary-950/90 sm:via-primary-900/75 sm:to-primary-800/40" />
        <div className="pattern-islamic absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 md:py-32 lg:px-8 lg:py-40">
          <p className="font-arab text-xl text-gold-300 sm:text-2xl">
            بسم الله الرحمن الرحيم
          </p>
          <h1 className="mt-3 max-w-2xl text-3xl font-extrabold leading-tight sm:mt-4 sm:text-4xl md:text-5xl lg:text-6xl">
            {site.name}
          </h1>
          <p className="mt-3 max-w-xl text-base text-primary-100 sm:mt-4 sm:text-lg">
            {site.tagline}. {site.address.short}.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row">
            <Link
              href="/kegiatan"
              className="rounded-full bg-gold-500 px-6 py-3 text-center font-semibold text-primary-950 hover:bg-gold-400"
            >
              Lihat Kegiatan
            </Link>
            <Link
              href="/profil"
              className="rounded-full border border-white/40 px-6 py-3 text-center font-semibold hover:bg-white/10"
            >
              Profil Masjid
            </Link>
          </div>
        </div>
      </section>

      {/* Jadwal sholat */}
      <section className="relative z-10 mx-auto -mt-6 sm:-mt-10 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-primary-100 bg-white p-4 shadow-lg sm:p-6">
          <h2 className="mb-4 text-lg font-bold text-primary-800">
            Jadwal Sholat Kota Depok
          </h2>
          <PrayerTimes />
        </div>
      </section>

      {/* Kegiatan rutin */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2 className="text-2xl font-bold text-primary-800">
            Kegiatan Rutin
          </h2>
          <Link
            href="/kegiatan"
            className="text-sm font-semibold text-primary-700 hover:underline"
          >
            Lihat jadwal mingguan →
          </Link>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {kegiatanRutin.map((k) => (
            <div
              key={k.nama}
              className="flex items-start gap-4 rounded-2xl border border-primary-100 bg-cream p-5"
            >
              {k.logo && (
                <Image
                  src={k.logo}
                  alt={`Logo ${k.nama}`}
                  width={56}
                  height={56}
                  className="h-14 w-14 shrink-0 rounded-xl bg-white object-contain p-1 shadow-sm ring-1 ring-primary-100"
                />
              )}
              <div className="min-w-0 flex-1">
                <span className="inline-block rounded-full bg-primary-100 px-3 py-1 text-xs font-semibold text-primary-700">
                  {k.untuk}
                </span>
                <h3 className="mt-2.5 font-bold leading-snug text-ink">
                  {k.nama}
                </h3>
                <p className="mt-1 text-sm text-muted">{formatHari(k.hari)}</p>
                <p className="text-sm font-medium text-primary-700">
                  {k.waktu}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Fasilitas */}
      <section className="bg-teal-soft">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <h2 className="text-2xl font-bold text-primary-800">Fasilitas</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {fasilitas.map((f) => (
              <li
                key={f}
                className="rounded-xl bg-white p-4 text-sm font-medium shadow-sm"
              >
                <span className="mr-2 text-gold-500">✦</span>
                {f}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Berita terbaru */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl font-bold text-primary-800">
            Berita Terbaru
          </h2>
          <Link
            href="/berita"
            className="text-sm font-semibold text-primary-700 hover:underline"
          >
            Lihat semua →
          </Link>
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {berita.slice(0, 3).map((b) => {
            const cover = b.gambar?.[0];
            return (
              <Link
                key={b.slug}
                href={`/berita/${b.slug}`}
                className="group overflow-hidden rounded-2xl border border-primary-100 bg-white shadow-sm transition hover:shadow-md"
              >
                {cover && (
                  <div className="relative h-44">
                    <Image
                      src={cover.src}
                      alt={cover.alt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                )}
                <div className="p-5">
                  <span className="rounded-full bg-primary-100 px-3 py-1 text-xs font-semibold text-primary-700">
                    {b.kategori}
                  </span>
                  <h3 className="mt-3 font-bold group-hover:text-primary-700">
                    {b.judul}
                  </h3>
                  <p className="mt-2 text-sm text-muted">{b.ringkasan}</p>
                  <p className="mt-3 text-xs text-muted">
                    {formatTanggal(b.tanggal)}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Ajakan media sosial */}
      <section className="bg-primary-900 text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-12 sm:px-6 lg:px-8">
          <div>
            <h2 className="text-2xl font-bold">
              Ikuti Kajian dan Kegiatan Kami
            </h2>
            <p className="mt-1 text-primary-100">
              Tonton rekaman kajian dan dapatkan info terbaru.
            </p>
          </div>
          <div className="flex gap-3">
            <a
              href={site.social.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-gold-500 px-5 py-3 font-semibold text-primary-950 hover:bg-gold-400"
            >
              YouTube
            </a>
            <a
              href={site.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/40 px-5 py-3 font-semibold hover:bg-white/10"
            >
              Instagram
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
