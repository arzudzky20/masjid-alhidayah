"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/data";

export default function Header() {
  const pathname = usePathname();
  const [openOnPath, setOpenOnPath] = useState<string | null>(null);
  const open = openOnPath === pathname;

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenOnPath(null);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  // Tutup menu saat layar melebar ke desktop agar body tidak tetap terkunci.
  useEffect(() => {
    if (!open) return;
    const media = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => {
      if (media.matches) setOpenOnPath(null);
    };
    closeOnDesktop();
    media.addEventListener("change", closeOnDesktop);
    return () => media.removeEventListener("change", closeOnDesktop);
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-primary-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
        <Link href="/" className="flex min-w-0 items-center gap-3">
          <Image
            src={site.logo}
            alt={`Logo DKM ${site.name}`}
            width={48}
            height={48}
            className="h-10 w-10 shrink-0 object-contain sm:h-12 sm:w-12"
            loading="eager"
          />
          <span className="min-w-0 leading-tight">
            <span className="block truncate text-sm font-bold text-primary-800 sm:text-base">
              {site.name}
            </span>
            <span className="block truncate text-xs text-muted">
              Pondok Cina, Depok
            </span>
          </span>
        </Link>

        {/* Desktop */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigasi utama">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={isActive(n.href) ? "page" : undefined}
              className={`rounded-full px-3 py-2 text-sm font-medium transition ${
                isActive(n.href)
                  ? "bg-primary-700 text-white"
                  : "text-ink hover:bg-primary-50 hover:text-primary-700"
              }`}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        {/* Mobile & tablet */}
        <button
          type="button"
          onClick={() => setOpenOnPath(open ? null : pathname)}
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-primary-200 text-primary-700 lg:hidden"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div
          id="menu-mobile"
          className="absolute inset-x-0 top-full h-[calc(100dvh-100%)] overflow-y-auto border-t border-primary-100 bg-white shadow-lg lg:hidden"
        >
          <nav
            className="mx-auto max-w-6xl space-y-1 px-4 py-4 sm:px-6"
            aria-label="Navigasi seluler"
          >
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setOpenOnPath(null)}
                aria-current={isActive(n.href) ? "page" : undefined}
                className={`block rounded-xl px-4 py-3.5 text-base font-medium ${
                  isActive(n.href)
                    ? "bg-primary-700 text-white"
                    : "text-ink hover:bg-primary-50"
                }`}
              >
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
