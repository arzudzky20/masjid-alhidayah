"use client";

import { useEffect } from "react";

export default function ErrorPage({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center px-4 py-20 text-center sm:px-6 sm:py-28 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-widest text-gold-600">
        Terjadi kesalahan
      </p>
      <h1 className="mt-2 text-2xl font-extrabold text-primary-800 sm:text-3xl">
        Halaman gagal dimuat
      </h1>
      <p className="mt-3 max-w-md text-muted">
        Silakan coba lagi. Jika masalah berlanjut, muat ulang halaman atau
        hubungi pengurus masjid.
      </p>
      <button
        type="button"
        onClick={retry}
        className="mt-7 rounded-full bg-primary-700 px-6 py-3 font-semibold text-white hover:bg-primary-800"
      >
        Coba Lagi
      </button>
    </section>
  );
}
