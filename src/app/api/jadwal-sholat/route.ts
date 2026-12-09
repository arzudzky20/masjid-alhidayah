import { cacheLife } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { isValidIsoDate } from "@/lib/date";

// Kota Depok di API MyQuran (data bersumber dari Kemenag RI)
const KOTA_ID = "1225";
const HHMM = /^\d{2}:\d{2}$/;

type Jadwal = {
  subuh: string;
  terbit: string;
  dzuhur: string;
  ashar: string;
  maghrib: string;
  isya: string;
};

/**
 * Jadwal satu tanggal tidak berubah, jadi aman di-cache per tanggal.
 * Dua percobaan membantu saat koneksi TLS pertama ke API gagal (ECONNRESET).
 */
async function ambilJadwal(tanggal: string): Promise<Jadwal> {
  "use cache";
  cacheLife("days");

  const [tahun, bulan, hari] = tanggal.split("-");
  const url = `https://api.myquran.com/v2/sholat/jadwal/${KOTA_ID}/${tahun}/${bulan}/${hari}`;

  let errorTerakhir: unknown;

  for (let percobaan = 0; percobaan < 2; percobaan++) {
    try {
      const res = await fetch(url, {
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);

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
        throw new Error("Data jadwal tidak valid");
      }

      return {
        subuh: j.subuh,
        terbit: j.terbit,
        dzuhur: j.dzuhur,
        ashar: j.ashar,
        maghrib: j.maghrib,
        isya: j.isya,
      };
    } catch (error) {
      errorTerakhir = error;
    }
  }

  throw errorTerakhir;
}

export async function GET(req: NextRequest) {
  const tgl = req.nextUrl.searchParams.get("tanggal") ?? "";
  if (!isValidIsoDate(tgl)) {
    return NextResponse.json(
      { error: "Format tanggal harus YYYY-MM-DD dan merupakan tanggal yang valid" },
      { status: 400 },
    );
  }

  const tahun = Number(tgl.slice(0, 4));
  if (tahun < 2020 || tahun > 2100) {
    return NextResponse.json(
      { error: "Tanggal di luar rentang yang diizinkan" },
      { status: 400 },
    );
  }

  try {
    const jadwal = await ambilJadwal(tgl);
    return NextResponse.json(jadwal, {
      headers: { "Cache-Control": "public, s-maxage=43200" },
    });
  } catch (error) {
    console.error("[api/jadwal-sholat] gagal mengambil jadwal:", error);
    return NextResponse.json(
      { error: "Gagal mengambil jadwal sholat" },
      { status: 502 },
    );
  }
}
