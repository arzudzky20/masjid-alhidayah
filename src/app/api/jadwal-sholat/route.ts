import { NextRequest, NextResponse } from "next/server";

// Kota Depok di API MyQuran (data bersumber dari Kemenag RI)
const KOTA_ID = "1225";

export async function GET(req: NextRequest) {
  const tgl = req.nextUrl.searchParams.get("tanggal") ?? "";
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(tgl);
  if (!m) return NextResponse.json({ error: "Format tanggal harus YYYY-MM-DD" }, { status: 400 });

  try {
    const res = await fetch(
      `https://api.myquran.com/v2/sholat/jadwal/${KOTA_ID}/${m[1]}/${m[2]}/${m[3]}`,
      { next: { revalidate: 86400 } },
    );
    if (!res.ok) throw new Error(String(res.status));
    const json = await res.json();
    const j = json?.data?.jadwal;
    if (!j) throw new Error("data kosong");
    return NextResponse.json(
      { subuh: j.subuh, terbit: j.terbit, dzuhur: j.dzuhur, ashar: j.ashar, maghrib: j.maghrib, isya: j.isya },
      { headers: { "Cache-Control": "public, s-maxage=43200" } },
    );
  } catch {
    return NextResponse.json({ error: "Gagal mengambil jadwal sholat" }, { status: 502 });
  }
}
