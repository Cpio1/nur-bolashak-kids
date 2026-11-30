"use client";

import { m } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import type { Lang } from "@/lib/site-config";

const options: { value: Lang; label: string; full: string }[] = [
  { value: "kk", label: "KZ", full: "Қазақша" },
  { value: "ru", label: "RU", full: "Русский" },
];

export function LanguageSwitcher({ id = "lang", className = "" }: { id?: string; className?: string }) {
  const { lang, setLang, t } = useI18n();
  return (
    <div
      role="radiogroup"
      aria-label={t.a11y.language}
      className={`relative inline-flex items-center rounded-full bg-cloud ring-1 ring-sky/15 ${className}`}
    >
      {options.map((o) => {
        const selected = o.value === lang;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={selected}
            aria-label={o.full}
            lang={o.value}
            onClick={() => setLang(o.value)}
            className={`relative z-0 inline-flex h-11 min-w-12 items-center justify-center rounded-full px-3 text-[13px] font-extrabold transition-colors focus-visible:outline-offset-1 ${
              selected ? "text-white" : "text-ink-soft hover:text-ink"
            }`}
          >
            {selected && (
              <m.span
                layoutId={`${id}-pill`}
                className="absolute inset-1 -z-10 rounded-full bg-sky-deep shadow-[0_3px_0_#1B4FAE]"
                transition={{ type: "spring", stiffness: 500, damping: 34 }}
              />
            )}
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
