"use client";

import { useEffect, useState } from "react";
import {
  fmtCountdown,
  formatTanggalSekarang,
  hijriText,
  isoOf,
  nextDayIso,
  wibEpoch,
  wibParts,
} from "@/lib/date";

type Jadwal = {
  subuh: string;
  terbit: string;
  dzuhur: string;
  ashar: string;
  maghrib: string;
  isya: string;
};

const SHOLAT: { key: keyof Jadwal; label: string }[] = [
  { key: "subuh", label: "Subuh" },
  { key: "dzuhur", label: "Dzuhur" },
  { key: "ashar", label: "Ashar" },
  { key: "maghrib", label: "Maghrib" },
  { key: "isya", label: "Isya" },
];

async function fetchJadwal(iso: string): Promise<Jadwal | null> {
  try {
    const r = await fetch(`/api/jadwal-sholat?tanggal=${iso}`);
    return r.ok ? await r.json() : null;
  } catch {
    return null;
  }
}

export default function PrayerTimes() {
  const [now, setNow] = useState<Date | null>(null);
  const [today, setToday] = useState<{ iso: string; j: Jadwal } | null>(null);
  const [tomorrow, setTomorrow] = useState<{ iso: string; j: Jadwal } | null>(null);
  const [errorIso, setErrorIso] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setNow(new Date());
    const init = setTimeout(tick, 0);
    const id = setInterval(tick, 1000);
    return () => {
      clearTimeout(init);
      clearInterval(id);
    };
  }, []);

  const p = now ? wibParts(now) : null;
  const iso = p ? isoOf(p.y, p.mo, p.d) : null;

  useEffect(() => {
    if (!iso) return;
    let alive = true;
    (async () => {
      const j = await fetchJadwal(iso);
      if (!alive) return;
      if (!j) {
        setErrorIso(iso);
        return;
      }
      setErrorIso(null);
      setToday({ iso, j });
      const nIso = nextDayIso(iso);
      const nj = await fetchJadwal(nIso);
      if (alive) {
        setTomorrow(nj ? { iso: nIso, j: nj } : null);
      }
    })();
    return () => {
      alive = false;
    };
  }, [iso]);

  if (iso && errorIso === iso) {
    return (
      <p className="text-sm text-red-600">
        Jadwal sholat sementara tidak dapat dimuat. Silakan muat ulang halaman.
      </p>
    );
  }
  if (!now || !today || today.iso !== iso || !p) {
    return (
      <div
        className="h-32 animate-pulse rounded-xl bg-primary-50"
        aria-label="Memuat jadwal sholat"
      />
    );
  }

  const nowMs = now.getTime();
  const besokIso = nextDayIso(today.iso);
  const besok = tomorrow?.iso === besokIso ? tomorrow : null;
  let next: { label: string; at: number } | null = null;
  for (const s of SHOLAT) {
    const at = wibEpoch(today.iso, today.j[s.key]);
    if (at > nowMs) {
      next = { label: s.label, at };
      break;
    }
  }
  if (!next && besok) {
    next = { label: "Subuh", at: wibEpoch(besok.iso, besok.j.subuh) };
  }

  const afterMaghrib = nowMs >= wibEpoch(today.iso, today.j.maghrib);

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
        <div>
          <p className="text-sm font-medium text-primary-700">
            {formatTanggalSekarang(now)}
          </p>
          <p className="text-sm text-gold-600">{hijriText(now, afterMaghrib)}</p>
        </div>
        {next && (
          <div className="rounded-xl bg-primary-50 px-4 py-2 sm:bg-transparent sm:p-0 sm:text-right">
            <p className="text-xs uppercase tracking-wide text-muted">
              Menuju {next.label}
            </p>
            <p
              className="font-mono text-2xl font-bold text-primary-800 sm:text-3xl"
              suppressHydrationWarning
            >
              {fmtCountdown(next.at - nowMs)}
            </p>
          </div>
        )}
      </div>

      <div className="mt-5 grid grid-cols-6 gap-2 sm:grid-cols-5 sm:gap-3">
        {SHOLAT.map((s, idx) => {
          const active = next?.label === s.label;
          return (
            <div
              key={s.key}
              className={`rounded-xl border p-3 text-center ${
                idx < 3 ? "col-span-2" : "col-span-3"
              } sm:col-span-1 ${
                active
                  ? "border-primary-600 bg-primary-700 text-white"
                  : "border-primary-100 bg-primary-50 text-ink"
              }`}
            >
              <p
                className={`text-xs font-medium ${
                  active ? "text-gold-300" : "text-muted"
                }`}
              >
                {s.label}
              </p>
              <p className="mt-1 text-lg font-bold sm:text-xl">
                {today.j[s.key]}
              </p>
            </div>
          );
        })}
      </div>
      <p className="mt-3 text-xs text-muted">
        Jadwal untuk Kota Depok (WIB), bersumber dari Kemenag RI.
      </p>
    </div>
  );
}
