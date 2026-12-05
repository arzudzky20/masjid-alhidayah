import Image from "next/image";
import Link from "next/link";
import { nav, site } from "@/lib/site";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-primary-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/logo-alhidayah.png" alt="Logo DKM Masjid Al-Hidayah" width={48} height={48} className="h-12 w-12 object-contain" priority />
          <span className="leading-tight">
            <span className="block text-sm font-bold text-primary-800">{site.name}</span>
            <span className="block text-xs text-muted">Pondok Cina, Depok</span>
          </span>
        </Link>
        <nav className="hidden gap-1 lg:flex">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="rounded-full px-3 py-2 text-sm font-medium text-ink transition hover:bg-primary-50 hover:text-primary-700"
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <details className="relative lg:hidden">
          <summary className="cursor-pointer list-none rounded-lg border border-primary-200 px-3 py-2 text-sm font-medium text-primary-700">
            Menu
          </summary>
          <div className="absolute right-0 mt-2 w-52 rounded-xl border border-primary-100 bg-white p-2 shadow-lg">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className="block rounded-lg px-3 py-2 text-sm hover:bg-primary-50">
                {n.label}
              </Link>
            ))}
          </div>
        </details>
      </div>
    </header>
  );
}
