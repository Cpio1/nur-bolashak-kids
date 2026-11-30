"use client";

import { m } from "framer-motion";
import { Apple, Banana, Carrot, Cherry, Croissant, Info, Milk, Salad, UtensilsCrossed, Wheat, type LucideIcon } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { siteConfig } from "@/lib/site-config";
import { Reveal } from "@/components/ui/AnimatedSection";
import { Mascot } from "@/components/ui/Mascot";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Sparkle, Star } from "@/components/ui/DecorativeShapes";

/** Декоративные продукты вокруг тарелки (не являются меню!) */
const foods: { icon: LucideIcon; angle: number; bg: string; color: string; shape: string }[] = [
  { icon: Apple, angle: -90, bg: "bg-tangerine-soft", color: "#E0452B", shape: "blob-a" },
  { icon: Carrot, angle: -45, bg: "bg-sun-soft", color: "#F07A1A", shape: "blob-b" },
  { icon: Milk, angle: 0, bg: "bg-sky-soft", color: "#2563D4", shape: "blob-c" },
  { icon: Wheat, angle: 45, bg: "bg-sun-soft", color: "#C98A1B", shape: "blob-a" },
  { icon: Salad, angle: 90, bg: "bg-mint-soft", color: "#1F8A63", shape: "blob-b" },
  { icon: Banana, angle: 135, bg: "bg-sun-soft", color: "#D9A400", shape: "blob-c" },
  { icon: Cherry, angle: 180, bg: "bg-tangerine-soft", color: "#D93A4A", shape: "blob-a" },
  { icon: Croissant, angle: 225, bg: "bg-tangerine-soft", color: "#C46A1E", shape: "blob-b" },
];

function Plate() {
  const { t } = useI18n();
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[290px] sm:max-w-[340px] lg:max-w-[390px]">
      {/* орбита */}
      <svg viewBox="0 0 100 100" className="deco absolute inset-0 h-full w-full animate-spin-slow" aria-hidden="true">
        <circle cx="50" cy="50" r="41" fill="none" stroke="#4386EF" strokeOpacity=".22" strokeWidth=".7" strokeDasharray="2 3" />
      </svg>
      {/* тарелка */}
      <div className="absolute inset-[22%] grid place-items-center rounded-full bg-white shadow-[0_14px_30px_-12px_rgba(35,51,77,.35),inset_0_0_0_10px_#F5F9FF,inset_0_0_0_12px_#DBE8FD]">
        <div className="text-center leading-none">
          <UtensilsCrossed className="mx-auto mb-1 h-5 w-5 text-ink-soft/60 sm:h-6 sm:w-6" aria-hidden="true" />
          <span className="block font-display text-[3.2rem] font-semibold text-sky-deep sm:text-[3.8rem] lg:text-[4.4rem]">
            {siteConfig.mealsPerDay}
          </span>
          <span className="mt-1 block text-[13px] font-extrabold text-ink-soft sm:text-sm">
            {t.nutrition.times} · {t.nutrition.perDay}
          </span>
        </div>
      </div>
      {/* продукты */}
      {foods.map(({ icon: Icon, angle, bg, color, shape }, i) => {
        const rad = (angle * Math.PI) / 180;
        const x = 50 + 41 * Math.cos(rad);
        const y = 50 + 41 * Math.sin(rad);
        return (
          <m.span
            key={i}
            aria-hidden="true"
            className="deco absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${x}%`, top: `${y}%` }}
            initial={{ scale: 0.6, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 320, damping: 14, delay: 0.04 * i }}
          >
            <span
              className={`${shape} ${bg} grid h-10 w-10 animate-float place-items-center ring-2 ring-white shadow-[0_6px_14px_-8px_rgba(35,51,77,.5)] sm:h-12 sm:w-12 lg:h-14 lg:w-14`}
              style={{ animationDelay: `${-i * 0.7}s` }}
            >
              <Icon className="h-5 w-5 sm:h-6 sm:w-6 lg:h-7 lg:w-7" style={{ color }} />
            </span>
          </m.span>
        );
      })}
    </div>
  );
}

export function Nutrition() {
  const { t } = useI18n();
  const meals = Array.from({ length: siteConfig.mealsPerDay }, (_, i) => i + 1);
  const mealColors = ["#FFD43B", "#FF9254", "#65C9A4", "#4386EF", "#FFD43B"];

  return (
    <section id="nutrition" aria-labelledby="nutrition-title" className="relative overflow-hidden bg-white py-12 sm:py-14 lg:py-16">
      <Star className="right-[6%] top-8 h-5 w-5 animate-twinkle lg:h-8 lg:w-8" color="#65C9A4" />
      <Sparkle className="bottom-10 left-[5%] h-4 w-4 animate-twinkle lg:h-6 lg:w-6" color="#FF9254" />
      <div className="deco absolute -right-20 top-1/3 h-64 w-64 rounded-full bg-sun/15 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-[1240px] items-center gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_1fr] lg:gap-12">
        <div className="order-2 lg:order-1">
          <Reveal>
            <SectionTitle id="nutrition-title" eyebrow={t.nutrition.eyebrow} title={t.nutrition.title} accent="#65C9A4" />
          </Reveal>
          <Reveal delay={0.05}>
            <p className="mt-4 max-w-[34rem] text-[15px] leading-relaxed text-ink-soft sm:text-base lg:text-[17px]">{t.nutrition.text}</p>
          </Reveal>

          {/* 5 приёмов пищи — без выдуманных названий и времени */}
          <Reveal delay={0.08}>
            <div className="relative mt-5 max-w-[26rem]">
              <span className="deco absolute left-5 right-5 top-1/2 border-t-[3px] border-dashed border-sky/35" aria-hidden="true" />
              <ol className="relative flex justify-between" aria-label={`${siteConfig.mealsPerDay} ${t.nutrition.times} ${t.nutrition.perDay}`}>
                {meals.map((n, i) => (
                  <m.li
                    key={n}
                    initial={{ y: 10, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 380, damping: 14, delay: 0.06 * i }}
                    className="grid h-11 w-11 place-items-center rounded-full border-4 border-white font-display text-lg font-semibold text-ink shadow-[0_5px_0_rgba(35,51,77,.12)] sm:h-12 sm:w-12"
                    style={{ backgroundColor: mealColors[i % mealColors.length] }}
                  >
                    {n}
                  </m.li>
                ))}
              </ol>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-5 max-w-[34rem] text-[15px] font-semibold leading-relaxed text-ink sm:text-base">{t.nutrition.hint}</p>
            <p className="mt-3 flex max-w-[34rem] items-start gap-2 text-[13px] leading-snug text-ink-soft">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-deep" aria-hidden="true" />
              {t.nutrition.note}
            </p>
          </Reveal>
        </div>

        <Reveal className="relative order-1 lg:order-2">
          <Plate />
          <Mascot variant="girl" className="absolute bottom-0 right-[2%] h-[72px] w-[50px] sm:right-[10%] sm:h-[92px] sm:w-[64px] lg:right-[2%] lg:h-[118px] lg:w-[82px]" />
        </Reveal>
      </div>
    </section>
  );
}
