"use client";

import { m } from "framer-motion";
import { Cloud as CloudIcon, ExternalLink, FileText, FolderOpen, HardDrive, Hourglass, type LucideIcon } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { siteConfig, type DocumentLink } from "@/lib/site-config";
import { Reveal } from "@/components/ui/AnimatedSection";
import { Button } from "@/components/ui/Button";
import { Sparkle, Star } from "@/components/ui/DecorativeShapes";
import { SectionTitle } from "@/components/ui/SectionTitle";

const kindIcon: Record<DocumentLink["kind"], LucideIcon> = {
  "google-drive": HardDrive,
  "mail-ru": CloudIcon,
  pdf: FileText,
  other: ExternalLink,
};

/** Иллюстрация папки с документами */
function FolderArt() {
  return (
    <svg viewBox="0 0 160 130" className="h-full w-full" aria-hidden="true" focusable="false">
      <path d="M14 30c0-6 4-10 10-10h34l12 12h66c6 0 10 4 10 10v68c0 6-4 10-10 10H24c-6 0-10-4-10-10Z" fill="#FF9254" />
      <g className="animate-float" style={{ animationDuration: "5s" }}>
        <rect x="34" y="14" width="78" height="92" rx="8" fill="#fff" transform="rotate(-6 73 60)" />
        <rect x="46" y="10" width="78" height="92" rx="8" fill="#F5F9FF" stroke="#DBE8FD" strokeWidth="2" transform="rotate(5 85 56)" />
        <path d="M60 34h44M60 46h44M60 58h30" stroke="#4386EF" strokeWidth="5" strokeLinecap="round" transform="rotate(5 85 56)" />
        <circle cx="104" cy="82" r="10" fill="#FFD43B" transform="rotate(5 85 56)" />
      </g>
      <path d="M8 56c0-6 4-10 10-10h124c6 0 10 4 10 10l-6 56c-1 6-5 10-11 10H25c-6 0-10-4-11-10Z" fill="#FFB385" />
      <path d="M62 80c4 5 14 5 18 0" stroke="#23334D" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <circle cx="60" cy="72" r="3" fill="#23334D" />
      <circle cx="82" cy="72" r="3" fill="#23334D" />
    </svg>
  );
}

export function Documents() {
  const { t, l } = useI18n();
  const { mainUrl, items } = siteConfig.documents;
  const hasDocs = Boolean(mainUrl) || items.length > 0;

  return (
    <section id="documents" aria-labelledby="documents-title" className="relative overflow-hidden bg-white py-12 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-[1100px] px-4 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-[36px_26px_40px_28px] bg-gradient-to-br from-sun-soft via-white to-tangerine-soft p-5 ring-2 ring-sun/60 sm:p-8 lg:p-10">
            <Star className="right-5 top-5 h-5 w-5 animate-twinkle lg:h-7 lg:w-7" color="#FF9254" />
            <Sparkle className="bottom-6 left-[46%] hidden h-5 w-5 animate-twinkle sm:block" color="#4386EF" />

            <div className="grid items-center gap-6 md:grid-cols-[1fr_auto] lg:gap-10">
              <div className="order-2 md:order-1">
                <SectionTitle id="documents-title" eyebrow={t.documents.eyebrow} title={t.documents.title} accent="#FF9254" />
                {hasDocs ? (
                  <>
                    <p className="mt-4 max-w-[34rem] text-[15px] leading-relaxed text-ink-soft sm:text-base">{t.documents.text}</p>
                    {mainUrl && (
                      <Button
                        href={mainUrl}
                        external
                        variant="sky"
                        size="lg"
                        className="mt-5 w-full sm:w-auto"
                        icon={<FolderOpen className="h-5 w-5" />}
                        aria-label={`${t.documents.button} (${t.a11y.newTab})`}
                      >
                        {t.documents.button}
                      </Button>
                    )}
                    {items.length > 0 && (
                      <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                        {items.map((d) => {
                          const Icon = kindIcon[d.kind];
                          return (
                            <li key={d.url}>
                              <m.a
                                href={d.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ x: 3 }}
                                className="flex min-h-12 items-center gap-3 rounded-2xl bg-white px-4 py-2 font-bold text-ink ring-1 ring-ink/10 transition-colors hover:ring-sky"
                              >
                                <Icon className="h-5 w-5 shrink-0 text-sky-deep" aria-hidden="true" />
                                <span className="min-w-0 flex-1">{l(d.title)}</span>
                                <ExternalLink className="h-4 w-4 shrink-0 text-ink-soft" aria-hidden="true" />
                                <span className="sr-only">({t.a11y.newTab})</span>
                              </m.a>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </>
                ) : (
                  <div className="mt-5 flex max-w-[34rem] items-start gap-3 rounded-2xl bg-white/80 p-4 ring-1 ring-ink/10" role="status">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-sun text-ink">
                      <Hourglass className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block font-extrabold text-ink">{t.documents.pendingTitle}</span>
                      <span className="mt-0.5 block text-[15px] leading-snug text-ink-soft">{t.documents.pendingText}</span>
                    </span>
                  </div>
                )}
              </div>
              <div className="order-1 mx-auto h-[104px] w-[128px] sm:h-[130px] sm:w-[160px] md:order-2 lg:h-[160px] lg:w-[196px]">
                <FolderArt />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
