import manifest from "./galeri-manifest.json";

export type GaleriItem = {
  id: string;
  judul: string;
  kategori: string;
  src: string;
  alt: string;
  deskripsi?: string;
  kredit?: string;
  /** Tanggal dalam format ISO `YYYY-MM-DD`. */
  tanggal?: string;
  width: number;
  height: number;
};

/** Metadata internal untuk sinkronisasi inkremental; tidak dipakai UI. */
export type GaleriSource = {
  id: string;
  src: string;
  modifiedTime: string;
};

export type GaleriManifest = {
  generatedAt: string;
  kategori: string[];
  items: GaleriItem[];
  sources?: Record<string, GaleriSource>;
};

const data = manifest as GaleriManifest;

/** Daftar foto galeri, dihasilkan oleh `npm run sync:galeri`. */
export const galeri: GaleriItem[] = data.items;

/** Kategori galeri sesuai urutan di `galeri-meta.json`. */
export const kategoriGaleri: string[] = data.kategori;

export const galeriGeneratedAt = data.generatedAt;
