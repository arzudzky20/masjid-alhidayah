import Image from "next/image";
import Link from "next/link";
import { nav, site } from "@/data";

export default function Footer() {
  return (
    <footer className="bg-primary-950 text-primary-100">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <span className="inline-block rounded-full bg-white p-2">
            <Image
              src={site.logo}
              alt={`Logo DKM ${site.name}`}
              width={72}
              height={72}
              className="h-[72px] w-[72px] object-contain"
            />
          </span>
          <h3 className="mt-3 text-lg font-bold text-white">{site.name}</h3>
          <p className="mt-2 text-sm text-primary-200">{site.tagline}</p>
          <p className="mt-4 text-sm">{site.address.full}</p>
        </div>
        <div>
          <h4 className="font-semibold text-gold-300">Menu</h4>
          <ul className="mt-3 space-y-2 text-sm">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-white">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-gold-300">Ikuti Kami</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a
                href={site.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                YouTube Risalah Al-Hidayah
              </a>
            </li>
            <li>
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                Instagram Remaja Masjid
              </a>
            </li>
            <li>
              <a
                href={site.address.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                Lokasi di Google Maps
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-800 py-4 text-center text-xs text-primary-300">
        © 2026 {site.name}. Seluruh hak cipta dilindungi.
      </div>
    </footer>
  );
}
