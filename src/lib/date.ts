const pad = (n: number) => String(n).padStart(2, "0");

const tanggalFormatter = new Intl.DateTimeFormat("id-ID", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Asia/Jakarta",
});

const wibFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Jakarta",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});

const hijriFormatter = new Intl.DateTimeFormat("id-ID-u-ca-islamic-umalqura", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Asia/Jakarta",
});

export function formatTanggal(iso: string) {
  return tanggalFormatter.format(new Date(`${iso}T12:00:00+07:00`));
}

export function formatTanggalSekarang(d: Date) {
  return tanggalFormatter.format(d);
}

export function isValidIsoDate(iso: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return false;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));

  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

export function wibParts(d: Date) {
  const p = wibFormatter.formatToParts(d);
  const g = (t: string) => Number(p.find((x) => x.type === t)!.value);
  return {
    y: g("year"),
    mo: g("month"),
    d: g("day"),
    h: g("hour"),
    mi: g("minute"),
    s: g("second"),
  };
}

export const isoOf = (y: number, mo: number, d: number) =>
  `${y}-${pad(mo)}-${pad(d)}`;

export function wibEpoch(iso: string, hhmm: string) {
  return new Date(`${iso}T${hhmm}:00+07:00`).getTime();
}

export function nextDayIso(iso: string) {
  const t = new Date(`${iso}T12:00:00+07:00`).getTime() + 86_400_000;
  const p = wibParts(new Date(t));
  return isoOf(p.y, p.mo, p.d);
}

export function fmtCountdown(ms: number) {
  const t = Math.max(0, Math.floor(ms / 1000));
  return `${pad(Math.floor(t / 3600))}:${pad(Math.floor((t % 3600) / 60))}:${pad(t % 60)}`;
}

export function hijriText(now: Date, afterMaghrib: boolean) {
  const d = afterMaghrib ? new Date(now.getTime() + 86_400_000) : now;
  return hijriFormatter.format(d).replace(/ H$/, "") + " H";
}
