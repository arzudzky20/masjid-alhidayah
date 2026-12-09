import type { Metadata } from "next";
import { PageHero } from "@/components";
import { site } from "@/data";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Kontak & Lokasi",
  path: "/kontak",
  description: `Alamat, lokasi, dan media sosial resmi ${site.name}, ${site.address.short}.`,
});

export default function KontakPage() {
  return (
    <>
      <PageHero
        title="Kontak & Lokasi"
        subtitle="Kunjungi dan ikuti kegiatan kami."
      />
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 sm:py-14 md:grid-cols-2 lg:px-8">
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-bold text-primary-800">Alamat</h2>
            <p className="mt-2">{site.address.full}</p>
            <a
              href={site.address.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block rounded-full bg-primary-700 px-5 py-2 text-sm font-semibold text-white hover:bg-primary-800"
            >
              Buka di Google Maps
            </a>
          </div>
          <div>
            <h2 className="text-xl font-bold text-primary-800">Media Sosial</h2>
            <ul className="mt-2 space-y-2">
              <li>
                <a
                  className="text-primary-700 underline"
                  href={site.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  YouTube Risalah Al-Hidayah
                </a>
              </li>
              <li>
                <a
                  className="text-primary-700 underline"
                  href={site.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram Remaja Masjid Al-Hidayah
                </a>
              </li>
            </ul>
          </div>
          <p className="text-sm text-muted">
            Nomor WhatsApp dan email akan ditambahkan setelah data diterima.
          </p>
        </div>
        <div className="overflow-hidden rounded-2xl border border-primary-100 shadow">
          <iframe
            title={`Peta ${site.name}`}
            src={site.address.mapsEmbed}
            className="h-80 w-full md:h-full md:min-h-96"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            sandbox="allow-same-origin allow-scripts"
            allow="geolocation"
          />
        </div>
      </div>
    </>
  );
}
