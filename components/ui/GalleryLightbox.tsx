"use client";

import { AnimatePresence, m } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useRef } from "react";
import { useI18n } from "@/lib/i18n";
import { asset } from "@/lib/base-path";
import type { Photo } from "@/lib/site-config";

interface LightboxProps {
  photos: Photo[];
  index: number | null;
  onClose: () => void;
  onChange: (index: number) => void;
}

/**
 * Полноэкранный просмотр: закрытие кнопкой, Escape и кликом вне фото;
 * стрелки ← → и свайп для переключения; фокус удерживается внутри окна.
 */
export function GalleryLightbox({ photos, index, onClose, onChange }: LightboxProps) {
  const { t, l } = useI18n();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = index !== null;
  const count = photos.length;

  const prev = useCallback(() => index !== null && onChange((index - 1 + count) % count), [index, count, onChange]);
  const next = useCallback(() => index !== null && onChange((index + 1) % count), [index, count, onChange]);

  // актуальные обработчики в ref — эффект подписывается один раз на открытие
  const handlers = useRef({ onClose, prev, next });
  handlers.current = { onClose, prev, next };

  useEffect(() => {
    if (!open) return;
    const returnFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus({ preventScroll: true });
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handlers.current.onClose();
      else if (e.key === "ArrowLeft") handlers.current.prev();
      else if (e.key === "ArrowRight") handlers.current.next();
      else if (e.key === "Tab" && dialogRef.current) {
        const f = dialogRef.current.querySelectorAll<HTMLElement>("button");
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      returnFocus?.focus?.({ preventScroll: true });
    };
  }, [open]);

  const photo = index !== null ? photos[index] : null;

  return (
    <AnimatePresence>
      {open && photo && (
        <m.div
          ref={dialogRef}
          key="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={t.gallery.viewer}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#16223a]/90 p-3 backdrop-blur-sm sm:p-8"
          style={{ height: "100dvh" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <m.img
              key={photo.src}
              src={asset(photo.src)}
              alt={l(photo.alt)}
              width={photo.width}
              height={photo.height}
              className="max-h-[calc(100dvh-140px)] max-w-full touch-pan-y select-none rounded-2xl object-contain shadow-2xl sm:max-h-[calc(100dvh-120px)] sm:max-w-[min(1200px,calc(100vw-160px))]"
              style={{ width: "auto", height: "auto" }}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              drag={count > 1 ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.5}
              onDragEnd={(_, info) => {
                if (info.offset.x < -60) next();
                else if (info.offset.x > 60) prev();
              }}
              draggable={false}
            />
          </AnimatePresence>

          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={t.gallery.close}
            className="absolute right-3 top-3 grid h-12 w-12 place-items-center rounded-full bg-white text-ink shadow-lg transition-transform hover:scale-105 active:scale-95 sm:right-5 sm:top-5"
          >
            <X className="h-6 w-6" aria-hidden="true" />
          </button>

          {count > 1 && (
            <>
              <button
                type="button"
                onClick={prev}
                aria-label={t.gallery.prev}
                className="absolute bottom-4 left-4 grid h-12 w-12 place-items-center rounded-full bg-white/95 text-ink shadow-lg transition-transform hover:scale-105 active:scale-95 sm:bottom-auto sm:left-5 sm:top-1/2 sm:-translate-y-1/2"
              >
                <ChevronLeft className="h-6 w-6" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label={t.gallery.next}
                className="absolute bottom-4 right-4 grid h-12 w-12 place-items-center rounded-full bg-white/95 text-ink shadow-lg transition-transform hover:scale-105 active:scale-95 sm:bottom-auto sm:right-5 sm:top-1/2 sm:-translate-y-1/2"
              >
                <ChevronRight className="h-6 w-6" aria-hidden="true" />
              </button>
              <p className="absolute bottom-7 left-1/2 -translate-x-1/2 rounded-full bg-white/15 px-3 py-1 text-sm font-bold tabular-nums text-white" aria-live="polite">
                {(index ?? 0) + 1} / {count}
              </p>
            </>
          )}
        </m.div>
      )}
    </AnimatePresence>
  );
}
