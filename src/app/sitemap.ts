import type { MetadataRoute } from "next";
import { berita, site } from "@/data";

const urlFor = (path: string) => `${site.url}${path === "/" ? "" : path}`;

const halamanStatis: MetadataRoute.Sitemap = [
  { url: urlFor("/"), changeFrequency: "weekly", priority: 1 },
  { url: urlFor("/profil"), changeFrequency: "monthly", priority: 0.8 },
  { url: urlFor("/kegiatan"), changeFrequency: "weekly", priority: 0.9 },
  { url: urlFor("/khotib"), changeFrequency: "weekly", priority: 0.8 },
  { url: urlFor("/berita"), changeFrequency: "weekly", priority: 0.8 },
  { url: urlFor("/galeri"), changeFrequency: "monthly", priority: 0.6 },
  { url: urlFor("/kontak"), changeFrequency: "monthly", priority: 0.7 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const halamanBerita: MetadataRoute.Sitemap = berita.map((item) => ({
    url: urlFor(`/berita/${item.slug}`),
    lastModified: new Date(`${item.tanggal}T12:00:00+07:00`),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...halamanStatis, ...halamanBerita];
}
