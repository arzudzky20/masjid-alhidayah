"use client";

type GaleriFilterProps = {
  kategori: string[];
  aktif: string;
  total: number;
  jumlah: Record<string, number>;
  onChange: (kategori: string) => void;
};

export default function GaleriFilter({
  kategori,
  aktif,
  total,
  jumlah,
  onChange,
}: GaleriFilterProps) {
  if (kategori.length === 0) return null;

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div
        className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1"
        role="group"
        aria-label="Filter kategori galeri"
      >
        {["Semua", ...kategori].map((value) => {
          const selected = aktif === value;
          const count = jumlah[value] ?? 0;

          return (
            <button
              key={value}
              type="button"
              aria-pressed={selected}
              onClick={() => onChange(value)}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition ${
                selected
                  ? "border-primary-700 bg-primary-700 text-white"
                  : "border-primary-200 bg-white text-primary-800 hover:border-primary-400 hover:bg-primary-50"
              }`}
            >
              {value}{" "}
              <span
                className={`ml-1 text-xs ${
                  selected ? "text-primary-100" : "text-muted"
                }`}
              >
                {count}
              </span>
              <span className="sr-only"> foto</span>
            </button>
          );
        })}
      </div>
      <p className="shrink-0 text-sm text-muted" aria-live="polite">
        Menampilkan {total} foto
      </p>
    </div>
  );
}
