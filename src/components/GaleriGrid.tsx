"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import type { GaleriItem } from "@/data";
import { formatTanggal, isValidIsoDate } from "@/lib/date";
import GaleriFilter from "./GaleriFilter";
import Lightbox from "./Lightbox";

const SEMUA = "Semua";

type GaleriGridProps = {
  items: GaleriItem[];
  kategori: string[];
};

export default function GaleriGrid({ items, kategori }: GaleriGridProps) {
  const [aktif, setAktif] = useState(SEMUA);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = useMemo(() => {
    return aktif === SEMUA
      ? items
      : items.filter((item) => item.kategori === aktif);
  }, [aktif, items]);

  const jumlah = useMemo(() => {
    const counts: Record<string, number> = { [SEMUA]: items.length };

    for (const item of items) {
      counts[item.kategori] = (counts[item.kategori] ?? 0) + 1;
    }

    return counts;
  }, [items]);

  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-primary-200 bg-primary-50/60 p-10 text-center">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-white text-primary-600 shadow-sm">
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M4 7h3l2-3h6l2 3h3v12H4z" />
            <circle cx="12" cy="13" r="3.5" />
          </svg>
        </div>
        <p className="mt-4 text-lg font-semibold text-primary-800">
          Galeri sedang disiapkan
        </p>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted">
          Foto dokumentasi masjid dan kegiatan akan tampil di sini setelah
          proses sinkronisasi selesai.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <GaleriFilter
        kategori={kategori}
        aktif={aktif}
        total={filtered.length}
        jumlah={jumlah}
        onChange={setAktif}
      />

      {filtered.length === 0 ? (
        <p className="rounded-2xl border border-primary-100 bg-primary-50 p-8 text-center text-sm text-muted">
          Belum ada foto pada kategori ini.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filtered.map((item, index) => {
            const tanggal =
              item.tanggal && isValidIsoDate(item.tanggal)
                ? formatTanggal(item.tanggal)
                : null;

            return (
              <figure
                key={item.id}
                className="overflow-hidden rounded-2xl border border-primary-100 bg-white shadow-sm transition hover:shadow-md"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className="group block w-full text-left focus-visible:outline-2 focus-visible:outline-primary-600"
                >
                  <span className="sr-only">Buka foto: </span>
                  <span className="relative block aspect-[4/3] overflow-hidden bg-primary-50">
                    <Image
                      src={item.src}
                      alt=""
                      fill
                      loading={index === 0 ? "eager" : undefined}
                      fetchPriority={index === 0 ? "high" : undefined}
                      className="object-cover transition duration-300 motion-safe:group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    />
                    <span
                      className="absolute inset-0 bg-primary-950/0 transition group-hover:bg-primary-950/10"
                      aria-hidden="true"
                    />
                    <span
                      className="absolute bottom-2 right-2 grid h-8 w-8 place-items-center rounded-full bg-white/90 text-primary-800 opacity-0 shadow-sm transition group-hover:opacity-100 group-focus-visible:opacity-100"
                      aria-hidden="true"
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        aria-hidden="true"
                      >
                        <circle cx="11" cy="11" r="7" />
                        <path d="M16 16l5 5M8 11h6M11 8v6" />
                      </svg>
                    </span>
                  </span>
                  <span className="block p-3">
                    <span className="line-clamp-2 text-sm font-medium text-ink">
                      {item.judul}
                    </span>
                    <span className="mt-1 block text-xs text-gold-600">
                      {item.kategori}
                      {tanggal ? ` · ${tanggal}` : ""}
                    </span>
                  </span>
                </button>
              </figure>
            );
          })}
        </div>
      )}

      {lightboxIndex !== null && filtered[lightboxIndex] && (
        <Lightbox
          items={filtered}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </div>
  );
}
