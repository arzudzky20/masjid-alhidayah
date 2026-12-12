"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  type TouchEvent,
} from "react";
import type { GaleriItem } from "@/data";
import { formatTanggal, isValidIsoDate } from "@/lib/date";

type LightboxProps = {
  items: GaleriItem[];
  index: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
};

export default function Lightbox({
  items,
  index,
  onClose,
  onNavigate,
}: LightboxProps) {
  const item = items[index];
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);
  const titleId = useId();
  const descriptionId = useId();

  const sebelumnya = useCallback(() => {
    onNavigate((index - 1 + items.length) % items.length);
  }, [index, items.length, onNavigate]);

  const berikutnya = useCallback(() => {
    onNavigate((index + 1) % items.length);
  }, [index, items.length, onNavigate]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previousActive = document.activeElement as HTMLElement | null;

    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      previousActive?.focus();
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        sebelumnya();
        return;
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        berikutnya();
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
      );

      if (!focusable || focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [berikutnya, onClose, sebelumnya]);

  if (!item) return null;

  const tanggal =
    item.tanggal && isValidIsoDate(item.tanggal)
      ? formatTanggal(item.tanggal)
      : null;
  const hasDescription = Boolean(item.deskripsi);
  const canNavigate = items.length > 1;

  const onTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const onTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;

    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(delta) < 50) return;
    if (delta > 0) sebelumnya();
    else berikutnya();
  };

  return (
    <div
      className="fixed inset-0 z-[60] overflow-y-auto bg-primary-950/95 backdrop-blur-sm"
      role="presentation"
      onClick={onClose}
    >
      <div className="flex min-h-full items-center justify-center p-4 sm:p-6">
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          aria-describedby={hasDescription ? descriptionId : undefined}
          tabIndex={-1}
          onClick={(event) => event.stopPropagation()}
          className="relative w-full max-w-5xl rounded-2xl bg-primary-950/70 p-4 pt-14 shadow-2xl sm:p-6 sm:pt-14"
        >
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Tutup galeri"
            className="absolute right-2 top-2 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>

          <p className="absolute left-4 top-5 text-sm text-primary-200">
            {index + 1} / {items.length}
          </p>

          <div
            className="relative flex min-h-0 items-center justify-center px-0 sm:px-14"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            {canNavigate && (
              <button
                type="button"
                onClick={sebelumnya}
                aria-label="Foto sebelumnya"
                className="absolute left-2 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:left-0"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>
            )}

            <div className="relative h-[52dvh] w-full sm:h-[68dvh]">
              <Image
                src={item.src}
                alt={item.alt || item.judul}
                fill
                loading="eager"
                sizes="(max-width: 1024px) 100vw, 80vw"
                draggable={false}
                className="object-contain"
              />
            </div>

            {canNavigate && (
              <button
                type="button"
                onClick={berikutnya}
                aria-label="Foto berikutnya"
                className="absolute right-2 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-0"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M9 6l6 6-6 6" />
                </svg>
              </button>
            )}
          </div>

          <div className="mt-4 text-center sm:text-left">
            <h2 id={titleId} className="text-lg font-bold text-white sm:text-xl">
              {item.judul}
            </h2>
            <p className="mt-1 text-sm text-primary-200">
              {item.kategori}
              {tanggal ? ` · ${tanggal}` : ""}
            </p>
            {hasDescription && (
              <p
                id={descriptionId}
                className="mx-auto mt-2 max-w-2xl text-sm text-primary-100 sm:mx-0"
              >
                {item.deskripsi}
              </p>
            )}
            {item.kredit && (
              <p className="mt-1 text-xs text-primary-300">
                Foto: {item.kredit}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
