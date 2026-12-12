/**
 * Sinkronisasi galeri dari Google Drive (atau folder lokal untuk pengujian).
 *
 * Alur:
 * 1. Baca folder root secara rekursif. Folder tingkat pertama menjadi kategori.
 * 2. Unduh/optimalkan gambar ke `public/galeri/<kategori>/...` sebagai WebP.
 * 3. Tulis `src/data/galeri-manifest.json` untuk dipakai halaman /galeri.
 *
 * Jalankan:
 *   npm run sync:galeri
 *   npm run sync:galeri -- --clean
 *   npm run sync:galeri -- --local "C:\path\ke\folder"
 */

import { existsSync, readFileSync } from "node:fs";
import {
  mkdir,
  readFile,
  readdir,
  rmdir,
  stat,
  unlink,
  writeFile,
} from "node:fs/promises";
import path from "node:path";
import { google, type drive_v3 } from "googleapis";
import sharp from "sharp";
import type {
  GaleriItem,
  GaleriManifest,
  GaleriSource,
} from "../src/data/galeri";

const ROOT = process.cwd();
const GALERI_DIR = path.join(ROOT, "public", "galeri");
const MANIFEST_PATH = path.join(ROOT, "src", "data", "galeri-manifest.json");
const META_PATH = path.join(ROOT, "src", "data", "galeri-meta.json");
const DEFAULT_KATEGORI = "Lainnya";
const DRIVE_SCOPE = "https://www.googleapis.com/auth/drive.readonly";

type CliOptions = {
  folderId?: string;
  credentials?: string;
  local?: string;
  clean: boolean;
  force: boolean;
  strict: boolean;
  optional: boolean;
  maxWidth: number;
  quality: number;
};

type MetaItem = {
  judul?: string;
  deskripsi?: string;
  alt?: string;
  kredit?: string;
  tanggal?: string;
};

type GaleriMeta = {
  kategoriOrder?: string[];
  items?: Record<string, MetaItem>;
};

type SourceEntry = {
  sourceId: string;
  relPath: string;
  kategori: string;
  name: string;
  modifiedTime: string;
  description?: string;
  takenAt?: string;
  width?: number;
  height?: number;
  load: () => Promise<Buffer>;
};

type ScanResult = {
  entries: SourceEntry[];
  warnings: string[];
};

type ProcessedEntry = {
  item: GaleriItem;
  source: GaleriSource;
};

function loadLocalEnv() {
  const file = path.join(ROOT, ".env.local");
  const loadEnvFile = (
    process as typeof process & {
      loadEnvFile?: (file?: string) => void;
    }
  ).loadEnvFile;

  if (loadEnvFile) {
    try {
      loadEnvFile(file);
      return;
    } catch {
      // .env.local opsional; abaikan bila belum ada atau tidak valid.
      return;
    }
  }

  // Fallback untuk Node < 20.12 yang belum punya process.loadEnvFile.
  try {
    const content = readFileSync(file, "utf8");

    for (const rawLine of content.split(/\r?\n/)) {
      const line = rawLine.trim();
      if (!line || line.startsWith("#")) continue;

      const separator = line.indexOf("=");
      if (separator === -1) continue;

      const key = line.slice(0, separator).trim();
      if (
        !/^[A-Za-z_][A-Za-z0-9_]*$/.test(key) ||
        process.env[key] !== undefined
      ) {
        continue;
      }

      let value = line.slice(separator + 1).trim();
      const quote = value[0];

      if (
        (quote === '"' || quote === "'") &&
        value.length > 1 &&
        value.endsWith(quote)
      ) {
        value = value.slice(1, -1);
      }

      process.env[key] = value;
    }
  } catch {
    // .env.local opsional; abaikan bila belum ada atau tidak valid.
  }
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function envInt(name: string, fallback: number) {
  const value = Number.parseInt(process.env[name] ?? "", 10);
  return Number.isFinite(value) ? value : fallback;
}

function printHelp() {
  console.log(`
Sinkronisasi galeri Masjid Jami' Al-Hidayah

Pemakaian:
  npm run sync:galeri
  npm run sync:galeri -- --clean
  npm run sync:galeri -- --force
  npm run sync:galeri -- --local "C:\\path\\ke\\folder"

Opsi:
  --folder-id <id|url>     ID atau URL folder root Google Drive
  --credentials <file>     Path JSON service account
  --local <folder>         Pakai folder lokal (tanpa Google Drive)
  --clean                  Hapus file galeri yang sudah tidak dipakai
  --force                  Unduh ulang semua foto
  --max-width <px>         Lebar/tinggi maksimum hasil (default 2000)
  --quality <1-100>        Kualitas WebP (default 82)
  --strict                 Gagal bila konfigurasi atau pemrosesan bermasalah
  --optional               Diam saja bila konfigurasi Drive belum diisi
  --help                   Tampilkan bantuan ini

Environment:
  GOOGLE_DRIVE_FOLDER_ID
  GOOGLE_DRIVE_CREDENTIALS       JSON service account atau path file
  GOOGLE_DRIVE_CREDENTIALS_FILE  Default: google-drive-credentials.json
  GALERI_MAX_WIDTH               Default: 2000
  GALERI_QUALITY                 Default: 82
`);
}

function parseArgs(argv: string[]): CliOptions {
  const options: CliOptions = {
    folderId: process.env.GOOGLE_DRIVE_FOLDER_ID,
    credentials:
      process.env.GOOGLE_DRIVE_CREDENTIALS ??
      process.env.GOOGLE_APPLICATION_CREDENTIALS,
    clean: false,
    force: false,
    strict: false,
    optional: false,
    maxWidth: clamp(envInt("GALERI_MAX_WIDTH", 2000), 400, 6000),
    quality: clamp(envInt("GALERI_QUALITY", 82), 40, 95),
  };

  for (let index = 0; index < argv.length; index += 1) {
    const argument = argv[index];
    const separator = argument.indexOf("=");
    const flag = separator === -1 ? argument : argument.slice(0, separator);
    const inlineValue =
      separator === -1 ? undefined : argument.slice(separator + 1);

    const readValue = () => {
      if (inlineValue !== undefined) return inlineValue;
      const next = argv[index + 1];
      if (!next || next.startsWith("--")) {
        throw new Error(`Nilai untuk ${flag} tidak ditemukan.`);
      }
      index += 1;
      return next;
    };

    switch (flag) {
      case "--folder-id":
        options.folderId = readValue();
        break;
      case "--credentials":
        options.credentials = readValue();
        break;
      case "--local":
        options.local = readValue();
        break;
      case "--max-width": {
        const value = Number.parseInt(readValue(), 10);
        if (Number.isFinite(value)) {
          options.maxWidth = clamp(value, 400, 6000);
        }
        break;
      }
      case "--quality": {
        const value = Number.parseInt(readValue(), 10);
        if (Number.isFinite(value)) {
          options.quality = clamp(value, 40, 95);
        }
        break;
      }
      case "--clean":
        options.clean = true;
        break;
      case "--force":
        options.force = true;
        break;
      case "--strict":
        options.strict = true;
        break;
      case "--optional":
        options.optional = true;
        break;
      case "--help":
      case "-h":
        printHelp();
        process.exit(0);
        break;
      default:
        throw new Error(`Argumen tidak dikenal: ${argument}`);
    }
  }

  return options;
}

function slugify(value: string) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function stripExtension(value: string) {
  return value.replace(/\.[^.]+$/, "");
}

function humanizeFileName(value: string) {
  const base = stripExtension(value)
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!base) return "Foto";

  return base.replace(/\p{L}[\p{L}\p{N}'’]*/gu, (word) => {
    return word.charAt(0).toUpperCase() + word.slice(1);
  });
}

function isSupportedImage(mimeType: string | null | undefined, name: string) {
  if (mimeType?.startsWith("image/")) {
    return mimeType !== "image/gif" && mimeType !== "image/svg+xml";
  }

  return new Set([
    ".jpg",
    ".jpeg",
    ".png",
    ".webp",
    ".avif",
    ".heic",
    ".heif",
    ".tif",
    ".tiff",
    ".bmp",
  ]).has(path.extname(name).toLowerCase());
}

function normalizeFolderId(value: string) {
  const match = value.match(/\/folders\/([A-Za-z0-9_-]+)/);
  return (match?.[1] ?? value).trim();
}

function parseTakenAt(time?: string | null, modifiedTime?: string | null) {
  if (time) {
    const match = /^(\d{4}):(\d{2}):(\d{2})/.exec(time);
    if (match) return `${match[1]}-${match[2]}-${match[3]}`;
  }

  if (modifiedTime) {
    const date = new Date(modifiedTime);
    if (!Number.isNaN(date.getTime())) return date.toISOString().slice(0, 10);
  }

  return undefined;
}

function normalizeTanggal(value?: string) {
  const trimmed = value?.trim();
  return trimmed && /^\d{4}-\d{2}-\d{2}$/.test(trimmed) ? trimmed : undefined;
}

async function loadCredentials(value?: string) {
  const source =
    value ??
    process.env.GOOGLE_DRIVE_CREDENTIALS ??
    process.env.GOOGLE_APPLICATION_CREDENTIALS;

  const parse = (raw: string, label: string) => {
    try {
      return JSON.parse(raw) as Record<string, unknown>;
    } catch {
      throw new Error(`File kredensial tidak valid: ${label}`);
    }
  };

  if (source) {
    const trimmed = source.trim();
    if (trimmed.startsWith("{")) {
      return parse(trimmed, "GOOGLE_DRIVE_CREDENTIALS");
    }

    const file = path.isAbsolute(trimmed)
      ? trimmed
      : path.resolve(ROOT, trimmed);
    return parse(await readFile(file, "utf8"), file);
  }

  const file = path.resolve(
    ROOT,
    process.env.GOOGLE_DRIVE_CREDENTIALS_FILE ??
      "google-drive-credentials.json",
  );

  if (!existsSync(file)) return null;
  return parse(await readFile(file, "utf8"), file);
}

async function listFolder(drive: drive_v3.Drive, folderId: string) {
  const files: drive_v3.Schema$File[] = [];
  const escapedId = folderId.replace(/\\/g, "\\\\").replace(/'/g, "\\'");
  let pageToken: string | undefined;

  do {
    const response = await drive.files.list({
      q: `'${escapedId}' in parents and trashed = false`,
      fields:
        "nextPageToken, files(id,name,mimeType,modifiedTime,description,size,imageMediaMetadata(width,height,time))",
      pageSize: 1000,
      pageToken,
      supportsAllDrives: true,
      includeItemsFromAllDrives: true,
    });

    files.push(...(response.data.files ?? []));
    pageToken = response.data.nextPageToken ?? undefined;
  } while (pageToken);

  return files;
}

async function downloadDriveFile(drive: drive_v3.Drive, fileId: string) {
  const response = await drive.files.get(
    { fileId, alt: "media", supportsAllDrives: true },
    { responseType: "arraybuffer" },
  );

  const data: unknown = response.data;

  if (Buffer.isBuffer(data)) return data;
  if (data instanceof ArrayBuffer) return Buffer.from(data);
  if (ArrayBuffer.isView(data)) {
    return Buffer.from(data.buffer, data.byteOffset, data.byteLength);
  }
  if (typeof data === "string") return Buffer.from(data, "binary");

  throw new Error(`Format unduhan tidak dikenal untuk file ${fileId}.`);
}

async function scanDrive(
  drive: drive_v3.Drive,
  rootFolderId: string,
): Promise<ScanResult> {
  const entries: SourceEntry[] = [];
  const warnings: string[] = [];

  async function walk(
    folderId: string,
    segments: string[],
    kategori: string | undefined,
  ) {
    const children = (await listFolder(drive, folderId)).sort((a, b) => {
      return (a.name ?? "").localeCompare(b.name ?? "", "id", {
        numeric: true,
      });
    });

    for (const child of children) {
      if (!child.id || !child.name) continue;

      const relativeSegments = [...segments, child.name];

      if (child.mimeType === "application/vnd.google-apps.folder") {
        await walk(child.id, relativeSegments, kategori ?? child.name);
        continue;
      }

      if (child.mimeType === "application/vnd.google-apps.shortcut") {
        warnings.push(`Shortcut dilewati: ${relativeSegments.join("/")}`);
        continue;
      }

      if (!isSupportedImage(child.mimeType, child.name)) continue;

      const fileId = child.id;
      entries.push({
        sourceId: `drive:${fileId}`,
        relPath: relativeSegments.join("/"),
        kategori: kategori ?? DEFAULT_KATEGORI,
        name: child.name,
        modifiedTime: child.modifiedTime ?? new Date(0).toISOString(),
        description: child.description?.trim() || undefined,
        takenAt: parseTakenAt(
          child.imageMediaMetadata?.time,
          child.modifiedTime,
        ),
        width: child.imageMediaMetadata?.width ?? undefined,
        height: child.imageMediaMetadata?.height ?? undefined,
        load: () => downloadDriveFile(drive, fileId),
      });
    }
  }

  await walk(rootFolderId, [], undefined);
  return { entries, warnings };
}

async function scanLocal(localRoot: string): Promise<ScanResult> {
  const absoluteRoot = path.isAbsolute(localRoot)
    ? localRoot
    : path.resolve(ROOT, localRoot);
  const info = await stat(absoluteRoot).catch(() => null);

  if (!info?.isDirectory()) {
    throw new Error(`Folder lokal tidak ditemukan: ${absoluteRoot}`);
  }

  const entries: SourceEntry[] = [];
  const warnings: string[] = [];

  async function walk(
    directory: string,
    segments: string[],
    kategori: string | undefined,
  ) {
    const children = (await readdir(directory, { withFileTypes: true })).sort(
      (a, b) => a.name.localeCompare(b.name, "id", { numeric: true }),
    );

    for (const child of children) {
      if (child.name.startsWith(".")) continue;

      const fullPath = path.join(directory, child.name);
      const relativeSegments = [...segments, child.name];

      if (child.isDirectory()) {
        await walk(fullPath, relativeSegments, kategori ?? child.name);
        continue;
      }

      if (!child.isFile() || !isSupportedImage(undefined, child.name)) {
        continue;
      }

      const fileInfo = await stat(fullPath);
      const relPath = path
        .relative(absoluteRoot, fullPath)
        .split(path.sep)
        .join("/");

      entries.push({
        sourceId: `local:${relPath}`,
        relPath,
        kategori: kategori ?? DEFAULT_KATEGORI,
        name: child.name,
        modifiedTime: fileInfo.mtime.toISOString(),
        load: () => readFile(fullPath),
      });
    }
  }

  await walk(absoluteRoot, [], undefined);
  return { entries, warnings };
}

async function readManifest() {
  try {
    return JSON.parse(
      await readFile(MANIFEST_PATH, "utf8"),
    ) as GaleriManifest;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw new Error(`Manifest galeri tidak valid: ${MANIFEST_PATH}`);
  }
}

async function readMeta() {
  try {
    return JSON.parse(await readFile(META_PATH, "utf8")) as GaleriMeta;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return {};
    throw new Error(`File meta galeri tidak valid: ${META_PATH}`);
  }
}

async function fileExists(file: string) {
  try {
    return (await stat(file)).isFile();
  } catch {
    return false;
  }
}

function srcToPath(src: string) {
  return path.join(
    ROOT,
    "public",
    ...src.replace(/^\/+/, "").split("/"),
  );
}

function uniqueId(base: string, usedIds: Set<string>) {
  const slug = slugify(stripExtension(base)) || "foto";
  let id = slug;
  let counter = 2;

  while (usedIds.has(id)) {
    id = `${slug}-${counter}`;
    counter += 1;
  }

  usedIds.add(id);
  return id;
}

function buildOutput(entry: SourceEntry, usedSources: Set<string>) {
  const categorySlug = slugify(entry.kategori) || "lainnya";
  const segments = entry.relPath.split("/");
  const folders = segments
    .slice(0, -1)
    .map((segment) => slugify(segment) || "folder");

  if (folders.length === 0) {
    folders.push(categorySlug);
  } else if (folders[0] !== categorySlug) {
    folders.unshift(categorySlug);
  }

  const base = slugify(stripExtension(segments[segments.length - 1])) || "foto";
  let fileName = `${base}.webp`;
  let src = ["/galeri", ...folders, fileName].join("/");
  let counter = 2;

  while (usedSources.has(src.toLowerCase())) {
    fileName = `${base}-${counter}.webp`;
    src = ["/galeri", ...folders, fileName].join("/");
    counter += 1;
  }

  usedSources.add(src.toLowerCase());
  return { src, folders, fileName };
}

async function processEntry(
  entry: SourceEntry,
  options: CliOptions,
  meta: GaleriMeta,
  existingItems: Map<string, GaleriItem>,
  existingSources: Record<string, GaleriSource>,
  usedSources: Set<string>,
  usedIds: Set<string>,
  warnings: string[],
): Promise<ProcessedEntry | null> {
  const { src, folders, fileName } = buildOutput(entry, usedSources);
  const id = uniqueId(entry.relPath, usedIds);
  const metaItem = meta.items?.[id];
  const outPath = path.join(GALERI_DIR, ...folders, fileName);
  const previousSource = existingSources[entry.sourceId];
  const previousItem = previousSource
    ? existingItems.get(previousSource.id)
    : undefined;

  const canReuse =
    !options.force &&
    previousSource?.modifiedTime === entry.modifiedTime &&
    previousSource.src === src &&
    previousItem !== undefined &&
    previousItem.width > 0 &&
    previousItem.height > 0 &&
    (await fileExists(outPath));

  let width = previousItem?.width ?? 0;
  let height = previousItem?.height ?? 0;

  if (!canReuse) {
    try {
      const buffer = await entry.load();
      const result = await sharp(buffer, { failOn: "none" })
        .rotate()
        .resize({
          width: options.maxWidth,
          height: options.maxWidth,
          fit: "inside",
          withoutEnlargement: true,
        })
        .webp({ quality: options.quality })
        .toBuffer({ resolveWithObject: true });

      await mkdir(path.dirname(outPath), { recursive: true });
      await writeFile(outPath, result.data);
      width = result.info.width;
      height = result.info.height;
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);

      if (
        previousItem &&
        previousSource &&
        (await fileExists(srcToPath(previousItem.src)))
      ) {
        warnings.push(
          `Gagal memproses ${entry.relPath}; memakai versi lama. ${message}`,
        );

        return {
          item: {
            ...previousItem,
            judul: metaItem?.judul?.trim() || previousItem.judul,
            alt: metaItem?.alt?.trim() || previousItem.alt,
            deskripsi:
              metaItem?.deskripsi?.trim() || previousItem.deskripsi,
            kredit: metaItem?.kredit?.trim() || previousItem.kredit,
            tanggal:
              normalizeTanggal(metaItem?.tanggal) ?? previousItem.tanggal,
          },
          source: previousSource,
        };
      }

      warnings.push(`Gagal memproses ${entry.relPath}: ${message}`);
      return null;
    }
  }

  const judul =
    metaItem?.judul?.trim() || humanizeFileName(entry.name);

  const item: GaleriItem = {
    id,
    judul,
    kategori: entry.kategori,
    src,
    alt: metaItem?.alt?.trim() || judul,
    deskripsi: metaItem?.deskripsi?.trim() || entry.description,
    kredit: metaItem?.kredit?.trim(),
    tanggal: normalizeTanggal(metaItem?.tanggal) ?? entry.takenAt,
    width,
    height,
  };

  return {
    item,
    source: {
      id,
      src,
      modifiedTime: entry.modifiedTime,
    },
  };
}

async function listFiles(directory: string): Promise<string[]> {
  let children;

  try {
    children = await readdir(directory, { withFileTypes: true });
  } catch {
    return [];
  }

  const files: string[] = [];

  for (const child of children) {
    if (child.name.startsWith(".")) continue;

    const fullPath = path.join(directory, child.name);

    if (child.isDirectory()) {
      files.push(...(await listFiles(fullPath)));
    } else if (child.isFile()) {
      files.push(fullPath);
    }
  }

  return files;
}

async function removeEmptyDirectories(directory: string) {
  let children;

  try {
    children = await readdir(directory, { withFileTypes: true });
  } catch {
    return;
  }

  for (const child of children) {
    if (!child.isDirectory()) continue;

    const fullPath = path.join(directory, child.name);
    await removeEmptyDirectories(fullPath);

    try {
      await rmdir(fullPath);
    } catch {
      // Folder masih berisi file; biarkan.
    }
  }
}

function manifestComparable(manifest: GaleriManifest) {
  return JSON.stringify({
    kategori: manifest.kategori,
    items: manifest.items,
    sources: manifest.sources ?? {},
  });
}

async function main() {
  loadLocalEnv();

  const options = parseArgs(process.argv.slice(2));
  const [existing, meta] = await Promise.all([readManifest(), readMeta()]);
  const existingSources = existing?.sources ?? {};
  const existingItems = new Map(
    (existing?.items ?? []).map((item) => [item.id, item]),
  );

  let scan: ScanResult;

  if (options.local) {
    scan = await scanLocal(options.local);
  } else {
    const folderId = options.folderId?.trim();
    const credentials = await loadCredentials(options.credentials);

    if (!folderId || !credentials) {
      const missing = [
        !folderId ? "GOOGLE_DRIVE_FOLDER_ID" : null,
        !credentials ? "kredensial service account" : null,
      ].filter((value): value is string => value !== null);

      if (options.strict) {
        throw new Error(
          `Konfigurasi Google Drive belum lengkap: ${missing.join(", ")}.`,
        );
      }

      if (!options.optional) {
        console.log(
          `ℹ Sinkronisasi galeri dilewati: ${missing.join(", ")} belum diatur.`,
        );
        console.log(
          "  Lihat README bagian \"Galeri dari Google Drive\" untuk panduan setup.",
        );
      }

      return;
    }

    const auth = new google.auth.GoogleAuth({
      credentials,
      scopes: [DRIVE_SCOPE],
    });
    const drive = google.drive({ version: "v3", auth });
    const normalizedFolderId = normalizeFolderId(folderId);

    try {
      scan = await scanDrive(drive, normalizedFolderId);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      throw new Error(
        `Gagal membaca folder Google Drive (${normalizedFolderId}). ` +
          `Pastikan folder sudah dibagikan ke service account. ${message}`,
      );
    }
  }

  const kategoriTersedia = [...new Set(scan.entries.map((e) => e.kategori))];
  const kategoriOrder =
    meta.kategoriOrder?.filter((kategori) =>
      kategoriTersedia.includes(kategori),
    ) ?? [];
  const kategori = [
    ...kategoriOrder,
    ...kategoriTersedia
      .filter((value) => !kategoriOrder.includes(value))
      .sort((a, b) => a.localeCompare(b, "id")),
  ];
  const categoryRank = new Map(kategori.map((value, index) => [value, index]));

  scan.entries.sort((a, b) => {
    const categoryDiff =
      (categoryRank.get(a.kategori) ?? 0) -
      (categoryRank.get(b.kategori) ?? 0);

    return (
      categoryDiff ||
      a.relPath.localeCompare(b.relPath, "id", { numeric: true })
    );
  });

  const usedSources = new Set<string>();
  const usedIds = new Set<string>();
  const items: GaleriItem[] = [];
  const sources: Record<string, GaleriSource> = {};

  for (const entry of scan.entries) {
    const processed = await processEntry(
      entry,
      options,
      meta,
      existingItems,
      existingSources,
      usedSources,
      usedIds,
      scan.warnings,
    );

    if (!processed) continue;

    items.push(processed.item);
    sources[entry.sourceId] = processed.source;
  }

  const kategoriFinal = kategori.filter((value) =>
    items.some((item) => item.kategori === value),
  );

  const nextManifest: GaleriManifest = {
    generatedAt: new Date().toISOString(),
    kategori: kategoriFinal,
    items,
    sources,
  };

  const changed =
    !existing ||
    manifestComparable(existing) !== manifestComparable(nextManifest);

  if (changed) {
    await writeFile(
      MANIFEST_PATH,
      `${JSON.stringify(nextManifest, null, 2)}\n`,
      "utf8",
    );
  }

  for (const warning of scan.warnings) {
    console.warn(`⚠ ${warning}`);
  }

  console.log(
    changed
      ? `✓ Manifest galeri diperbarui: ${items.length} foto, ${kategoriFinal.length} kategori.`
      : `✓ Galeri sudah sinkron: ${items.length} foto, ${kategoriFinal.length} kategori.`,
  );

  for (const value of kategoriFinal) {
    const count = items.filter((item) => item.kategori === value).length;
    console.log(`  • ${value}: ${count} foto`);
  }

  const files = await listFiles(GALERI_DIR);
  const referenced = new Set(
    items.map((item) => path.resolve(srcToPath(item.src)).toLowerCase()),
  );
  const orphans = files.filter(
    (file) => !referenced.has(path.resolve(file).toLowerCase()),
  );

  if (orphans.length > 0) {
    if (options.clean) {
      for (const file of orphans) {
        await unlink(file);
      }
      await removeEmptyDirectories(GALERI_DIR);
      console.log(`✓ ${orphans.length} file galeri lama dihapus.`);
    } else {
      console.log(
        `ℹ ${orphans.length} file galeri lama tidak lagi dipakai. ` +
          "Jalankan dengan --clean untuk menghapusnya.",
      );
    }
  }

  if (options.strict && scan.warnings.length > 0) {
    process.exitCode = 1;
  }
}

main().catch((error) => {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`✖ Sinkronisasi galeri gagal: ${message}`);
  process.exitCode = 1;
});
