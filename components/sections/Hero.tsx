"use client";

import { m } from "framer-motion";
import { ArrowDown, Clock3, Users } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { siteConfig } from "@/lib/site-config";
import { scrollToSection } from "@/lib/use-active-section";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { Balloon, Cloud, Rainbow, Sparkle, Star, Sun } from "@/components/ui/DecorativeShapes";
import { KindergartenScene } from "@/components/ui/Illustrations";
import { Mascot } from "@/components/ui/Mascot";
import { PhotoFrame } from "@/components/ui/PhotoFrame";

/*
 * Первый экран: важный контент виден сразу (без задержек появления),
 * анимируются только мягкие «подлёты» с короткими длительностями.
 */
const enter = (delay: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export function Hero() {
  const { t } = useI18n();
  const photoAlt = t.hero.titleBefore + t.hero.titleName + t.hero.titleAfter;

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-gradient-to-b from-cloud via-[#EEF5FF] to-white pt-[var(--header-h)] lg:flex lg:min-h-[100svh] lg:items-center"
    >
      {/* фоновые фигуры */}
      <div className="deco absolute -left-24 top-10 h-72 w-72 rounded-full bg-sun/25 blur-3xl" aria-hidden="true" />
      <div className="deco absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-mint/20 blur-3xl" aria-hidden="true" />
      <Cloud className="left-[6%] top-[calc(var(--header-h)+18px)] h-6 w-12 animate-drift opacity-90 lg:h-10 lg:w-20" />
      <Cloud className="right-[38%] top-[calc(var(--header-h)+40px)] hidden h-8 w-16 animate-drift opacity-80 [animation-delay:-8s] lg:block" />
      <Star className="left-[46%] top-[calc(var(--header-h)+28px)] hidden h-6 w-6 animate-twinkle lg:block" />
      <Sparkle className="bottom-16 left-[4%] hidden h-6 w-6 animate-twinkle [animation-delay:-1.2s] lg:block" color="#4386EF" />

      <div className="relative mx-auto grid w-full max-w-[1240px] items-center gap-5 px-4 pb-10 pt-5 sm:px-6 md:gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:py-8 xl:gap-14">
        {/* ---------- Текст ---------- */}
        <div className="relative z-10 text-center lg:text-left">

          <m.h1
            id="hero-title"
            {...enter(0.05)}
            className="font-display text-[1.75rem] font-semibold leading-[1.15] text-ink min-[380px]:text-[1.95rem] sm:text-[2.4rem] lg:text-[2.6rem] xl:text-[3rem]"
          >
            {t.hero.titleBefore}
            <span className="relative inline-block whitespace-nowrap text-sky-deep">
              {t.hero.titleName}
              <svg
                viewBox="0 0 200 12"
                preserveAspectRatio="none"
                className="deco absolute -bottom-1.5 left-0 h-2.5 w-full lg:-bottom-2 lg:h-3"
                aria-hidden="true"
              >
                <m.path
                  d="M3 8C40 2 80 2 110 6s60 4 87-2"
                  fill="none"
                  stroke="#FFD43B"
                  strokeWidth="6"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.7, delay: 0.35, ease: "easeInOut" }}
                />
              </svg>
            </span>
            {t.hero.titleAfter}
          </m.h1>

          <m.p
            {...enter(0.1)}
            className="mt-3 font-display text-[1.02rem] font-semibold leading-snug text-tangerine-deep sm:text-lg lg:mt-4 lg:text-xl"
          >
            {t.hero.slogan}
          </m.p>
          <m.p
            {...enter(0.14)}
            className="mx-auto mt-2 max-w-[34rem] text-[15px] leading-relaxed text-ink-soft sm:text-base lg:mx-0 lg:mt-3 lg:text-[17px]"
          >
            {t.hero.description}
          </m.p>

          {/* факты: возраст и режим */}
          <m.ul {...enter(0.18)} className="mt-4 flex flex-wrap justify-center gap-2 sm:gap-3 lg:mt-6 lg:justify-start">
            <li className="blob-a flex items-center gap-2.5 bg-sun-soft py-2 pl-2.5 pr-4 ring-1 ring-sun/60">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-sun text-ink">
                <Users className="h-[18px] w-[18px]" aria-hidden="true" />
              </span>
              <span className="text-left leading-tight">
                <span className="block text-[12px] font-bold text-ink-soft">{t.hero.agesLabel}</span>
                <span className="block text-[15px] font-extrabold">{t.hero.ages}</span>
              </span>
            </li>
            <li className="blob-b flex items-center gap-2.5 bg-mint-soft py-2 pl-2.5 pr-4 ring-1 ring-mint/60">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-mint text-ink">
                <Clock3 className="h-[18px] w-[18px]" aria-hidden="true" />
              </span>
              <span className="text-left leading-tight">
                <span className="block text-[12px] font-bold text-ink-soft">{t.hero.hoursLabel}</span>
                <span className="block text-[15px] font-extrabold tabular-nums">{t.hero.hours}</span>
              </span>
            </li>
          </m.ul>

          <m.div
            {...enter(0.22)}
            className="mt-5 flex flex-col items-stretch gap-3 min-[400px]:flex-row min-[400px]:justify-center lg:mt-7 lg:justify-start"
          >
            <Button
              href={siteConfig.contacts.whatsapp}
              external
              variant="wa"
              size="lg"
              icon={<WhatsAppIcon className="h-5 w-5" />}
              aria-label={`${t.hero.whatsapp} (${t.a11y.newTab})`}
            >
              {t.hero.whatsapp}
            </Button>
            <Button
              href="#about"
              variant="outline"
              size="lg"
              icon={<ArrowDown className="h-5 w-5" />}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("about");
              }}
            >
              {t.hero.more}
            </Button>
          </m.div>
        </div>

        {/* ---------- Фото в органической рамке ---------- */}
        <m.div
          initial={{ opacity: 0, scale: 0.94, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 140, damping: 16, delay: 0.05 }}
          className="relative mx-auto w-full max-w-[340px] min-[400px]:max-w-[380px] sm:max-w-[460px] lg:max-w-[540px]"
        >
          <div className="relative px-3 pb-3 pt-4 sm:px-5 sm:pt-6">
            {/* цветная подложка-«тень» */}
            <div className="blob-b deco absolute inset-x-2 bottom-0 top-6 rotate-[-4deg] bg-sun sm:inset-x-4" aria-hidden="true" />
            <div className="blob-a deco absolute inset-x-5 bottom-2 top-2 rotate-[5deg] bg-sky/80 sm:inset-x-8" aria-hidden="true" />
            <PhotoFrame
              photo={siteConfig.images.hero}
              fallback={<KindergartenScene />}
              priority
              sizes="(min-width: 1024px) 540px, 90vw"
              className="blob-a relative aspect-[5/4] w-full border-[5px] border-white shadow-[0_18px_40px_-18px_rgba(35,51,77,.45)] sm:border-[6px]"
            />
            {!siteConfig.images.hero && <span className="sr-only">{photoAlt}</span>}
          </div>

          {/* декор вокруг рамки — небольшой, не перекрывает текст */}
          <Sun className="-right-1 -top-3 h-12 w-12 sm:h-16 sm:w-16 lg:-right-4 lg:-top-6 lg:h-[88px] lg:w-[88px]" />
          <Rainbow className="-left-1 top-1 h-6 w-11 sm:h-8 sm:w-16 lg:-left-6 lg:top-2 lg:h-12 lg:w-24" />
          <Balloon className="-right-1 bottom-10 h-11 w-6 animate-float sm:h-14 sm:w-7 lg:-right-6 lg:h-20 lg:w-10" color="#FF9254" />
          <Balloon className="right-5 bottom-16 hidden h-12 w-6 animate-float [animation-delay:-2s] sm:block lg:right-1 lg:h-16 lg:w-8" color="#65C9A4" />
          <Mascot variant="girl" className="absolute -bottom-2 -left-1 h-[86px] w-[60px] sm:h-[110px] sm:w-[78px] lg:-bottom-4 lg:-left-8 lg:h-[150px] lg:w-[106px]" />
        </m.div>
      </div>

      <div className="wave-bottom bg-white" aria-hidden="true" />
    </section>
  );
}
