"use client";

import { Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { sectionIds, siteConfig } from "@/lib/site-config";
import { scrollToSection } from "@/lib/use-active-section";
import { InstagramIcon } from "@/components/ui/BrandIcons";
import { Star } from "@/components/ui/DecorativeShapes";
import { Logo } from "./Logo";

export function Footer() {
  const { t } = useI18n();
  // Год считается в браузере, чтобы статическая сборка не «застывала» на годе сборки
  const [year, setYear] = useState<number | null>(null);
  useEffect(() => setYear(new Date().getFullYear()), []);

  return (
    <footer className="relative overflow-hidden bg-ink pb-6 pt-12 text-white lg:pt-14">
      <div className="wave-top bg-white" aria-hidden="true" />
      <Star className="right-[7%] top-10 h-5 w-5 animate-twinkle opacity-80 lg:h-7 lg:w-7" />
      <div className="mx-auto grid max-w-[1240px] gap-8 px-4 sm:px-6 md:grid-cols-[1.2fr_1fr_1fr] lg:gap-12">
        <div>
          <Logo
            href="#top"
            light
            label={t.a11y.home}
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("top");
            }}
          />
          <p className="mt-3 max-w-xs text-[15px] leading-relaxed text-white/80">{t.hero.slogan}</p>
          <p className="mt-2 text-sm font-semibold text-white/65">{t.contacts.legal}</p>
        </div>

        <nav aria-label={t.footer.sections}>
          <p className="mb-3 font-display text-[15px] font-semibold text-sun">{t.footer.sections}</p>
          <ul className="grid grid-cols-2 gap-x-4 md:grid-cols-1 lg:grid-cols-2">
            {sectionIds.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(id);
                  }}
                  className="inline-flex min-h-11 items-center text-[15px] font-semibold text-white/85 transition-colors hover:text-sun"
                >
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="mb-3 font-display text-[15px] font-semibold text-sun">{t.footer.contacts}</p>
          <ul className="space-y-1">
            <li>
              <a href={siteConfig.contacts.phoneHref} className="inline-flex min-h-11 items-center gap-2.5 font-bold tabular-nums transition-colors hover:text-sun">
                <Phone className="h-[18px] w-[18px] text-sun" aria-hidden="true" />
                {siteConfig.contacts.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={siteConfig.contacts.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2.5 font-bold transition-colors hover:text-sun"
              >
                <InstagramIcon className="h-[18px] w-[18px] text-sun" />
                {siteConfig.contacts.instagramHandle}
                <span className="sr-only">({t.a11y.newTab})</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-8 max-w-[1240px] px-4 sm:px-6">
        <p className="border-t border-white/15 pt-5 text-[13px] text-white/65">
          © <span suppressHydrationWarning>{year ?? ""}</span>{year ? " " : ""}«Нұр Болашақ» · {t.contacts.legal}. {t.footer.rights}
        </p>
      </div>
    </footer>
  );
}
