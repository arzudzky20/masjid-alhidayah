import type { Metadata } from "next";
import { GaleriGrid, PageHero } from "@/components";
import { galeri, kategoriGaleri, site } from "@/data";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Galeri",
  path: "/galeri",
  description:
    "Dokumentasi foto bangunan dan kegiatan Masjid Jami' Al-Hidayah, Pondok Cina, Depok.",
});

export default function GaleriPage() {
  return (
    <>
      <PageHero
        title="Galeri"
        subtitle="Dokumentasi foto bangunan dan kegiatan masjid."
      />
      <div className="mx-auto max-w-6xl space-y-14 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <section>
          <h2 className="text-2xl font-bold text-primary-800">Foto</h2>
          <p className="mt-1 text-sm text-muted">
            Dokumentasi bangunan dan kegiatan Masjid Jami&apos; Al-Hidayah.
          </p>
          <div className="mt-6">
            <GaleriGrid items={galeri} kategori={kategoriGaleri} />
          </div>
        </section>

        <section className="rounded-2xl bg-primary-900 p-8 text-white">
          <h2 className="text-2xl font-bold">Video</h2>
          <p className="mt-2 text-primary-100">
            Tonton rekaman kajian dan kegiatan di kanal YouTube Risalah
            Al-Hidayah.
          </p>
          <a
            href={site.social.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-block rounded-full bg-gold-500 px-6 py-3 font-semibold text-primary-950 hover:bg-gold-400"
          >
            Buka Kanal YouTube
          </a>
        </section>
      </div>
    </>
  );
}
