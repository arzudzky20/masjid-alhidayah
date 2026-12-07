import { NextRequest, NextResponse } from "next/server";

// Kota Depok di API MyQuran (data bersumber dari Kemenag RI)
const KOTA_ID = "1225";
const HHMM = /^\d{2}:\d{2}$/;

export async function GET(req: NextRequest) {
  const tgl = req.nextUrl.searchParams.get("tanggal") ?? "";
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(tgl);
  if (!m) {
    return NextResponse.json(
      { error: "Format tanggal harus YYYY-MM-DD" },
      { status: 400 },
    );
  }

  const year = Number(m[1]);
  const month = Number(m[2]);
  const day = Number(m[3]);
  if (year < 2020 || year > 2100 || month < 1 || month > 12 || day < 1 || day > 31) {
    return NextResponse.json(
      { error: "Tanggal di luar rentang yang diizinkan" },
      { status: 400 },
    );
  }

  try {
    const res = await fetch(
      `https://api.myquran.com/v2/sholat/jadwal/${KOTA_ID}/${m[1]}/${m[2]}/${m[3]}`,
      {
        next: { revalidate: 86400 },
        signal: AbortSignal.timeout(8000),
      },
    );
    if (!res.ok) throw new Error(String(res.status));
    const json = await res.json();
    const j = json?.data?.jadwal;
    if (
      !j ||
      !HHMM.test(j.subuh) ||
      !HHMM.test(j.terbit) ||
      !HHMM.test(j.dzuhur) ||
      !HHMM.test(j.ashar) ||
      !HHMM.test(j.maghrib) ||
      !HHMM.test(j.isya)
    ) {
      throw new Error("data tidak valid");
    }

    return NextResponse.json(
      {
        subuh: j.subuh,
        terbit: j.terbit,
        dzuhur: j.dzuhur,
        ashar: j.ashar,
        maghrib: j.maghrib,
        isya: j.isya,
      },
      { headers: { "Cache-Control": "public, s-maxage=43200" } },
    );
  } catch {
    return NextResponse.json(
      { error: "Gagal mengambil jadwal sholat" },
      { status: 502 },
    );
  }
}
