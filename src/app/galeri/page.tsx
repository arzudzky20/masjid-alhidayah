import type { Metadata } from "next";
import { PageHero } from "@/components";
import { galeri, site } from "@/data";

export const metadata: Metadata = { title: "Galeri" };

export default function GaleriPage() {
  return (
    <>
      <PageHero
        title="Galeri"
        subtitle="Dokumentasi foto dan video kegiatan masjid."
      />
      <div className="mx-auto max-w-6xl space-y-14 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <section>
          <h2 className="text-2xl font-bold text-primary-800">Foto</h2>
          <p className="mt-1 text-sm text-muted">
            Foto-foto asli akan dipasang setelah file diterima.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {galeri.map((g) => (
              <figure
                key={g.id}
                className="overflow-hidden rounded-2xl border border-primary-100 bg-primary-50"
              >
                <div className="grid aspect-[4/3] place-items-center bg-linear-to-br from-primary-100 to-teal-soft text-primary-600">
                  <span className="text-sm">Foto {g.id}</span>
                </div>
                <figcaption className="p-3 text-sm">
                  <span className="font-medium">{g.judul}</span>
                  <span className="ml-2 text-xs text-gold-600">
                    {g.kategori}
                  </span>
                </figcaption>
              </figure>
            ))}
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
