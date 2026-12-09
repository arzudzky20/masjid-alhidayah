import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components";
import { fasilitas, pengurus, profil, site } from "@/data";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Profil",
  path: "/profil",
  description:
    "Sejarah, visi, misi, fasilitas, dan struktur pengurus Masjid Jami' Al-Hidayah, Pondok Cina, Depok.",
});

export default function ProfilPage() {
  return (
    <>
      <PageHero
        title="Profil Masjid"
        subtitle={`${site.name}, ${site.address.short}`}
      />

      <div className="mx-auto max-w-6xl space-y-14 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <p className="rounded-xl border border-gold-300 bg-cream px-4 py-3 text-sm text-gold-600">
          Catatan: narasi sejarah, visi, dan misi di bawah ini masih berupa draf
          dan akan diperbarui sesuai data resmi pengurus.
        </p>

        <section>
          <h2 className="text-2xl font-bold text-primary-800">Sejarah Singkat</h2>
          <div className="mt-4 space-y-3 leading-relaxed text-ink">
            {profil.sejarah.map((paragraf, i) => (
              <p key={i}>{paragraf}</p>
            ))}
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl bg-primary-50 p-6">
            <h2 className="text-xl font-bold text-primary-800">Visi</h2>
            <p className="mt-3 leading-relaxed">{profil.visi}</p>
          </div>
          <div className="rounded-2xl bg-teal-soft p-6">
            <h2 className="text-xl font-bold text-primary-800">Misi</h2>
            <ol className="mt-3 list-decimal space-y-2 pl-5">
              {profil.misi.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ol>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary-800">Fasilitas</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {fasilitas.map((f) => (
              <li
                key={f}
                className="rounded-xl border border-primary-100 bg-white p-4 text-sm font-medium shadow-sm"
              >
                <span className="mr-2 text-gold-500">✦</span>
                {f}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary-800">
            Struktur Pengurus DKM & Guru Tetap
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pengurus.map((p) => (
              <div
                key={p.nama}
                className="rounded-2xl border border-primary-100 bg-white p-5 text-center shadow-sm"
              >
                <div className="relative mx-auto h-32 w-32 overflow-hidden rounded-full bg-primary-100 ring-4 ring-primary-200">
                  {p.foto ? (
                    <Image
                      src={p.foto}
                      alt={p.nama}
                      fill
                      sizes="128px"
                      className="object-cover object-top"
                    />
                  ) : (
                    <span className="grid h-full w-full place-items-center text-2xl font-bold text-primary-700">
                      {p.nama.split(" ").pop()?.[0]}
                    </span>
                  )}
                </div>
                <h3 className="mt-3 font-bold">{p.nama}</h3>
                <p className="text-sm text-muted">{p.jabatan}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-sm text-muted">
            Pengurus lainnya akan ditambahkan setelah data lengkap diterima.
          </p>
        </section>
      </div>
    </>
  );
}
