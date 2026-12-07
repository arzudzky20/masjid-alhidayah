import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Kontak" };

export default function KontakPage() {
  return (
    <>
      <PageHero title="Kontak & Lokasi" subtitle="Kunjungi dan ikuti kegiatan kami." />
      <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:px-8 py-10 sm:py-14 md:grid-cols-2">
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-bold text-primary-800">Alamat</h2>
            <p className="mt-2">{site.address.full}</p>
            <a href={site.address.maps} target="_blank" rel="noreferrer"
               className="mt-3 inline-block rounded-full bg-primary-700 px-5 py-2 text-sm font-semibold text-white hover:bg-primary-800">
              Buka di Google Maps
            </a>
          </div>
          <div>
            <h2 className="text-xl font-bold text-primary-800">Media Sosial</h2>
            <ul className="mt-2 space-y-2">
              <li><a className="text-primary-700 underline" href={site.social.youtube} target="_blank" rel="noreferrer">YouTube Risalah Al-Hidayah</a></li>
              <li><a className="text-primary-700 underline" href={site.social.instagram} target="_blank" rel="noreferrer">Instagram Remaja Masjid Al-Hidayah</a></li>
            </ul>
          </div>
          <p className="text-sm text-muted">Nomor WhatsApp dan email akan ditambahkan setelah data diterima.</p>
        </div>
        <div className="overflow-hidden rounded-2xl border border-primary-100 shadow">
          <iframe
            title="Peta Masjid Jami' Al-Hidayah"
            src="https://maps.google.com/maps?q=JRJQ%2BM73%20Pondok%20Cina%20Depok&output=embed"
            className="h-80 w-full md:h-full md:min-h-96"
            loading="lazy"
          />
        </div>
      </div>
    </>
  );
}
