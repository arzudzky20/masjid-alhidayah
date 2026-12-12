import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components";
import { berita } from "@/data";
import { formatTanggal } from "@/lib/date";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Berita & Artikel",
  path: "/berita",
  description:
    "Informasi dan tulisan seputar Masjid Jami' Al-Hidayah, kegiatan jama'ah, dan hari besar Islam.",
});

export default function BeritaPage() {
  return (
    <>
      <PageHero
        title="Berita & Artikel"
        subtitle="Informasi dan tulisan seputar masjid dan hari besar Islam."
      />
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 sm:px-6 sm:py-14 md:grid-cols-2 lg:grid-cols-3 lg:px-8">
        {berita.map((b, index) => {
          const cover = b.gambar?.[0];
          return (
            <Link
              key={b.slug}
              href={`/berita/${b.slug}`}
              className="group overflow-hidden rounded-2xl border border-primary-100 bg-white shadow-sm transition hover:shadow-md"
            >
              {cover ? (
                <div className="relative h-40">
                  <Image
                    src={cover.src}
                    alt={cover.alt}
                    fill
                    loading={index === 0 ? "eager" : undefined}
                    fetchPriority={index === 0 ? "high" : undefined}
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
              ) : (
                <div className="grid h-40 place-items-center bg-linear-to-br from-primary-600 to-primary-800 font-arab text-4xl text-gold-300">
                  ﷽
                </div>
              )}
              <div className="p-5">
                <span className="rounded-full bg-primary-100 px-3 py-1 text-xs font-semibold text-primary-700">
                  {b.kategori}
                </span>
                <h2 className="mt-3 font-bold group-hover:text-primary-700">
                  {b.judul}
                </h2>
                <p className="mt-2 text-sm text-muted">{b.ringkasan}</p>
                <p className="mt-3 text-xs text-muted">
                  {formatTanggal(b.tanggal)}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </>
  );
}
