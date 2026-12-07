import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import { berita, formatTanggal } from "@/lib/data";

export function generateStaticParams() {
  return berita.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const b = berita.find((x) => x.slug === slug);
  return { title: b?.judul ?? "Berita", description: b?.ringkasan };
}

export default async function BeritaDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const b = berita.find((x) => x.slug === slug);
  if (!b) notFound();

  return (
    <>
      <PageHero title={b.judul} subtitle={`${b.kategori} · ${formatTanggal(b.tanggal)}`} />
      <article className="mx-auto max-w-3xl space-y-4 px-4 sm:px-6 lg:px-8 py-10 sm:py-14 leading-relaxed">
        {b.isi.map((p, i) => <p key={i}>{p}</p>)}
        {b.sumber && (
          <p className="rounded-xl bg-primary-50 px-4 py-3 text-sm">
            Sumber:{" "}
            <a href={b.sumber.url} target="_blank" rel="noreferrer" className="font-semibold text-primary-700 underline">
              {b.sumber.nama}
            </a>
          </p>
        )}
        <Link href="/berita" className="mt-6 inline-block font-semibold text-primary-700 hover:underline">
          ← Kembali ke Berita
        </Link>
      </article>
    </>
  );
}
