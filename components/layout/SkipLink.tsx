"use client";

import { useI18n } from "@/lib/i18n";

export function SkipLink() {
  const { t } = useI18n();
  return (
    <a
      href="#about"
      className="fixed left-3 top-3 z-[200] -translate-y-24 rounded-full bg-ink px-4 py-3 font-bold text-white transition-transform focus:translate-y-0"
    >
      {t.a11y.skip}
    </a>
  );
}
