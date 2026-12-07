"use client";

import { useEffect, useState } from "react";

type Jadwal = { subuh: string; terbit: string; dzuhur: string; ashar: string; maghrib: string; isya: string };

const SHOLAT: { key: keyof Jadwal; label: string }[] = [
  { key: "subuh", label: "Subuh" },
  { key: "dzuhur", label: "Dzuhur" },
  { key: "ashar", label: "Ashar" },
  { key: "maghrib", label: "Maghrib" },
  { key: "isya", label: "Isya" },
];

// Waktu Jakarta (WIB) dari jam perangkat
function wibParts(d: Date) {
  const p = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta", year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23",
  }).formatToParts(d);
  const g = (t: string) => Number(p.find((x) => x.type === t)!.value);
  return { y: g("year"), mo: g("month"), d: g("day"), h: g("hour"), mi: g("minute"), s: g("second") };
}

const pad = (n: number) => String(n).padStart(2, "0");
const isoOf = (y: number, mo: number, d: number) => `${y}-${pad(mo)}-${pad(d)}`;

// Epoch milidetik untuk tanggal + "HH:MM" dalam WIB (UTC+7)
function wibEpoch(iso: string, hhmm: string) {
  return new Date(`${iso}T${hhmm}:00+07:00`).getTime();
}

function nextDayIso(iso: string) {
  const t = new Date(`${iso}T12:00:00+07:00`).getTime() + 86400000;
  const p = wibParts(new Date(t));
  return isoOf(p.y, p.mo, p.d);
}

async function fetchJadwal(iso: string): Promise<Jadwal | null> {
  try {
    const r = await fetch(`/api/jadwal-sholat?tanggal=${iso}`);
    return r.ok ? await r.json() : null;
  } catch {
    return null;
  }
}

function fmtCountdown(ms: number) {
  const t = Math.max(0, Math.floor(ms / 1000));
  return `${pad(Math.floor(t / 3600))}:${pad(Math.floor((t % 3600) / 60))}:${pad(t % 60)}`;
}

function hijriText(now: Date, afterMaghrib: boolean) {
  const d = afterMaghrib ? new Date(now.getTime() + 86400000) : now;
  return new Intl.DateTimeFormat("id-ID-u-ca-islamic-umalqura", {
    day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta",
  }).format(d).replace(/ H$/, "") + " H";
}

export default function PrayerTimes() {
  const [now, setNow] = useState<Date | null>(null);
  const [today, setToday] = useState<{ iso: string; j: Jadwal } | null>(null);
  const [tomorrow, setTomorrow] = useState<{ iso: string; j: Jadwal } | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const p = now ? wibParts(now) : null;
  const iso = p ? isoOf(p.y, p.mo, p.d) : null;

  useEffect(() => {
    if (!iso) return;
    let alive = true;
    (async () => {
      const j = await fetchJadwal(iso);
      if (!alive) return;
      if (!j) return setError(true);
      setError(false);
      setToday({ iso, j });
      const nIso = nextDayIso(iso);
      const nj = await fetchJadwal(nIso);
      if (alive && nj) setTomorrow({ iso: nIso, j: nj });
    })();
    return () => { alive = false; };
  }, [iso]);

  if (error) {
    return <p className="text-sm text-red-600">Jadwal sholat sementara tidak dapat dimuat. Silakan muat ulang halaman.</p>;
  }
  if (!now || !today || !p) {
    return <div className="h-32 animate-pulse rounded-xl bg-primary-50" aria-label="Memuat jadwal sholat" />;
  }

  const nowMs = now.getTime();
  let next: { label: string; at: number } | null = null;
  for (const s of SHOLAT) {
    const at = wibEpoch(today.iso, today.j[s.key]);
    if (at > nowMs) { next = { label: s.label, at }; break; }
  }
  if (!next && tomorrow) next = { label: "Subuh", at: wibEpoch(tomorrow.iso, tomorrow.j.subuh) };

  const afterMaghrib = nowMs >= wibEpoch(today.iso, today.j.maghrib);
  const tanggalMasehi = new Intl.DateTimeFormat("id-ID", {
    weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta",
  }).format(now);

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
        <div>
          <p className="text-sm font-medium text-primary-700">{tanggalMasehi}</p>
          <p className="text-sm text-gold-600">{hijriText(now, afterMaghrib)}</p>
        </div>
        {next && (
          <div className="rounded-xl bg-primary-50 px-4 py-2 sm:bg-transparent sm:p-0 sm:text-right">
            <p className="text-xs uppercase tracking-wide text-muted">Menuju {next.label}</p>
            <p className="font-mono text-2xl font-bold text-primary-800 sm:text-3xl" suppressHydrationWarning>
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
                active ? "border-primary-600 bg-primary-700 text-white" : "border-primary-100 bg-primary-50 text-ink"
              }`}
            >
              <p className={`text-xs font-medium ${active ? "text-gold-300" : "text-muted"}`}>{s.label}</p>
              <p className="mt-1 text-lg font-bold sm:text-xl">{today.j[s.key]}</p>
            </div>
          );
        })}
      </div>
      <p className="mt-3 text-xs text-muted">Jadwal untuk Kota Depok (WIB), bersumber dari Kemenag RI.</p>
    </div>
  );
}
