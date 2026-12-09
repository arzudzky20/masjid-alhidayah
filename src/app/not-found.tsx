import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Halaman Tidak Ditemukan",
};

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center px-4 py-20 text-center sm:px-6 sm:py-28 lg:px-8">
      <p className="font-arab text-4xl text-gold-500">﷽</p>
      <p className="mt-4 text-sm font-semibold uppercase tracking-widest text-primary-700">
        404
      </p>
      <h1 className="mt-2 text-2xl font-extrabold text-primary-800 sm:text-3xl">
        Halaman tidak ditemukan
      </h1>
      <p className="mt-3 max-w-md text-muted">
        Maaf, halaman yang Anda cari tidak tersedia atau sudah dipindahkan.
      </p>
      <Link
        href="/"
        className="mt-7 rounded-full bg-primary-700 px-6 py-3 font-semibold text-white hover:bg-primary-800"
      >
        Kembali ke Beranda
      </Link>
    </section>
  );
}
