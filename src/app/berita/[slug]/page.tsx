import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageHero } from "@/components";
import { berita, getBerita } from "@/data";
import { formatTanggal } from "@/lib/date";
import { createPageMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return berita.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const b = getBerita(slug);
  if (!b) return { title: "Berita tidak ditemukan" };

  return createPageMetadata({
    title: b.judul,
    path: `/berita/${b.slug}`,
    description: b.ringkasan,
    image: b.gambar?.[0]?.src,
    type: "article",
  });
}

export default function BeritaDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<BeritaDetailSkeleton />}>
      <BeritaDetailContent params={params} />
    </Suspense>
  );
}

async function BeritaDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const b = getBerita(slug);
  if (!b) notFound();

  const cover = b.gambar?.[0];
  const gambarLainnya = b.gambar?.slice(1) ?? [];

  return (
    <>
      <PageHero
        title={b.judul}
        subtitle={`${b.kategori} · ${formatTanggal(b.tanggal)}`}
      />
      <article className="mx-auto max-w-3xl space-y-4 px-4 py-10 leading-relaxed sm:px-6 sm:py-14 lg:px-8">
        {cover && (
          <figure>
            <div className="relative h-72 sm:h-96">
              <Image
                src={cover.src}
                alt={cover.alt}
                fill
                preload
                className="rounded-2xl object-cover"
                sizes="(max-width: 768px) 100vw, 768px"
              />
            </div>
            <figcaption className="mt-2 text-sm text-muted">
              {cover.kredit}
            </figcaption>
          </figure>
        )}
        {b.isi.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
        {gambarLainnya.length > 0 && (
          <div className="grid gap-4 pt-2 sm:grid-cols-2">
            {gambarLainnya.map((g, i) => (
              <figure key={i}>
                <div className="relative h-56">
                  <Image
                    src={g.src}
                    alt={g.alt}
                    fill
                    className="rounded-2xl object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <figcaption className="mt-2 text-sm text-muted">
                  {g.kredit}
                </figcaption>
              </figure>
            ))}
          </div>
        )}
        {b.sumber && (
          <p className="rounded-xl bg-primary-50 px-4 py-3 text-sm">
            Sumber:{" "}
            <a
              href={b.sumber.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-primary-700 underline"
            >
              {b.sumber.nama}
            </a>
          </p>
        )}
        <Link
          href="/berita"
          className="mt-6 inline-block font-semibold text-primary-700 hover:underline"
        >
          ← Kembali ke Berita
        </Link>
      </article>
    </>
  );
}

function BeritaDetailSkeleton() {
  return (
    <div role="status" aria-label="Memuat berita">
      <PageHero title="Berita" subtitle="Memuat berita..." />
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="h-72 animate-pulse rounded-2xl bg-primary-50 sm:h-96" />
        <div className="mt-6 space-y-3">
          <div className="h-4 w-full animate-pulse rounded bg-primary-50" />
          <div className="h-4 w-11/12 animate-pulse rounded bg-primary-50" />
          <div className="h-4 w-4/5 animate-pulse rounded bg-primary-50" />
        </div>
      </div>
    </div>
  );
}
