"use client";

import { ExternalLink, MapPinned } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { siteConfig } from "@/lib/site-config";

/**
 * Карта 2ГИС. Подключается, когда в site-config.ts указан map2gis.embedUrl
 * (2ГИС → «Поделиться» → «Встроить карту»). До этого — нейтральная заглушка
 * без случайного местоположения.
 */
export function MapEmbed() {
  const { t } = useI18n();
  const map = siteConfig.map2gis;

  if (map) {
    return (
      <div className="relative flex min-h-[260px] flex-1 flex-col">
        <iframe
          src={map.embedUrl}
          title={t.contacts.mapTitle}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full min-h-[260px] w-full flex-1 border-0"
        />
        {map.link && (
          <a
            href={map.link}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-3 left-3 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-4 text-sm font-extrabold text-ink shadow-lg"
          >
            {t.contacts.openMap}
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only">({t.a11y.newTab})</span>
          </a>
        )}
      </div>
    );
  }

  return (
    <div className="relative grid min-h-[200px] flex-1 place-items-center overflow-hidden bg-[#EAF2FF] px-5 py-8 sm:min-h-[240px]">
      {/* абстрактный «план» без реального местоположения */}
      <svg className="deco absolute inset-0 h-full w-full" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <g fill="none" strokeLinecap="round">
          <path d="M-10 70c80 10 140 60 220 50s140-60 200-40" stroke="#fff" strokeWidth="16" />
          <path d="M60 -10c10 80 -20 160 30 280" stroke="#fff" strokeWidth="12" />
          <path d="M290 -10c-20 90 30 170 0 280" stroke="#fff" strokeWidth="12" />
          <path d="M-10 200c120-20 260 10 420-20" stroke="#fff" strokeWidth="10" />
        </g>
        <rect x="110" y="140" width="56" height="40" rx="10" fill="#DDF4EB" />
        <rect x="200" y="20" width="60" height="44" rx="10" fill="#FFF4C7" />
        <rect x="316" y="110" width="60" height="50" rx="10" fill="#FFE6D7" />
        <circle cx="30" cy="130" r="18" fill="#DDF4EB" />
      </svg>
      <div className="relative max-w-[18rem] rounded-[22px] bg-white/95 px-5 py-4 text-center shadow-[0_12px_30px_-18px_rgba(35,51,77,.5)]" role="status">
        <span className="mx-auto mb-2 grid h-11 w-11 place-items-center rounded-full bg-sky-soft text-sky-deep">
          <MapPinned className="h-5 w-5" aria-hidden="true" />
        </span>
        <p className="font-display text-[15px] font-semibold text-ink">{t.contacts.mapTitle}</p>
        <p className="mt-1 text-[14px] leading-snug text-ink-soft">{t.contacts.mapPending}</p>
      </div>
    </div>
  );
}
