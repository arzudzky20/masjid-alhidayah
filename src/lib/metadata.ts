import type { Metadata } from "next";
import { site } from "@/data";

type PageMetadataInput = {
  title: string;
  path: string;
  description?: string;
  image?: string;
  type?: "website" | "article";
};

/**
 * Metadata halaman terpusat agar title, canonical, Open Graph, dan Twitter Card
 * konsisten di seluruh situs. URL relatif akan diselesaikan oleh metadataBase.
 */
export function createPageMetadata({
  title,
  path,
  description = site.description,
  image = site.heroImage,
  type = "website",
}: PageMetadataInput): Metadata {
  const isHome = path === "/";
  const fullTitle = isHome ? site.name : `${title} | ${site.name}`;

  return {
    title: isHome ? { absolute: site.name } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      locale: "id_ID",
      url: path,
      siteName: site.name,
      title: fullTitle,
      description,
      images: [{ url: image, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
