"use client";

import type { ReactNode } from "react";
import type { Photo } from "@/lib/site-config";
import { useI18n } from "@/lib/i18n";
import { asset } from "@/lib/base-path";

interface PhotoFrameProps {
  photo: Photo | null;
  /** Иллюстрация, которая показывается, пока фото нет */
  fallback: ReactNode;
  className?: string;
  priority?: boolean;
  sizes?: string;
}

/**
 * Рамка для фотографии: если фото указано в site-config — показываем его
 * (object-fit: cover + индивидуальный object-position), иначе — иллюстрацию.
 * Размер рамки задаётся снаружи (aspect-ratio), поэтому скачков вёрстки нет.
 */
export function PhotoFrame({ photo, fallback, className = "", priority = false, sizes }: PhotoFrameProps) {
  const { l } = useI18n();
  return (
    <div className={`relative overflow-hidden bg-sky-soft ${className}`}>
      {photo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={asset(photo.src)}
          alt={l(photo.alt)}
          width={photo.width}
          height={photo.height}
          sizes={sizes}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: photo.position ?? "50% 50%" }}
        />
      ) : (
        <div className="absolute inset-0 [&>svg]:h-full [&>svg]:w-full">{fallback}</div>
      )}
    </div>
  );
}
