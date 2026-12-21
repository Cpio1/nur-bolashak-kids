"use client";

import { AnimatePresence, m } from "framer-motion";
import {
  AlarmClock,
  Backpack,
  CalendarHeart,
  Candy,
  Check,
  ChevronDown,
  Clock3,
  Coins,
  Footprints,
  Gem,
  HeartPulse,
  House,
  Info,
  MessageCircleHeart,
  Moon,
  Pill,
  Rabbit,
  Scissors,
  Shirt,
  Smartphone,
  Sprout,
  Turtle,
  type LucideIcon,
} from "lucide-react";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { useI18n } from "@/lib/i18n";
import { Reveal } from "@/components/ui/AnimatedSection";
import { Cloud, Heart, Sparkle, Star } from "@/components/ui/DecorativeShapes";
import { SectionTitle } from "@/components/ui/SectionTitle";

type TabId = "adaptation" | "home" | "rules";

/** Цвета вкладок — из палитры сайта (sky / tangerine / mint) */
const tabs: { id: TabId; icon: LucideIcon; color: string; deep: string; chip: string }[] = [
  { id: "adaptation", icon: Sprout, color: "#4386EF", deep: "#2563D4", chip: "bg-sky text-white" },
  { id: "home", icon: Backpack, color: "#FF9254", deep: "#D9581A", chip: "bg-tangerine text-ink" },
  { id: "rules", icon: CalendarHeart, color: "#65C9A4", deep: "#1F8A63", chip: "bg-mint text-ink" },
];

/** Короткие подписи вкладок для узких экранов (полные — в заголовке панели) */
const shortTabs: Record<"kk" | "ru", Record<TabId, string>> = {
  kk: { adaptation: "Бейімделу", home: "Үйде қалдыру", rules: "6 ереже" },
  ru: { adaptation: "Адаптация", home: "Оставить дома", rules: "6 правил" },
};

/** Мягкие органические контуры — чередуются, чтобы карточки не были одинаковыми */
const softShapes = [
  "rounded-[22px_16px_24px_18px]",
  "rounded-[16px_24px_18px_22px]",
  "rounded-[24px_18px_16px_22px]",
];

const dropColors = ["#4386EF", "#FFD43B", "#65C9A4", "#FF9254", "#4386EF", "#65C9A4"];

/** Перемещение фокуса стрелками внутри группы (вкладки, варианты адаптации) */
function useArrowNav(count: number, onSelect: (i: number) => void) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKeyDown = (current: number) => (e: KeyboardEvent) => {
    let next = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (current + 1) % count;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (current - 1 + count) % count;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = count - 1;
    if (next < 0) return;
    e.preventDefault();
    onSelect(next);
    refs.current[next]?.focus();
  };
  return { refs, onKeyDown };
}

/* ---------------- Адаптация ---------------- */

const variantMeta: { icon: LucideIcon; bg: string; color: string; shape: string }[] = [
  { icon: Rabbit, bg: "#FFF4C7", color: "#B07D00", shape: "blob-a" },
  { icon: Footprints, bg: "#DDF4EB", color: "#1F8A63", shape: "blob-b" },
  { icon: Turtle, bg: "#DBE8FD", color: "#2563D4", shape: "blob-c" },
];

function AdaptationPanel() {
  const { t } = useI18n();
  const a = t.parents.adaptation;
  const uid = useId();
  const [openTip, setOpenTip] = useState<number | null>(0);
  const [variant, setVariant] = useState(1);
  const nav = useArrowNav(a.variants.length, setVariant);
  const v = a.variants[variant];

  return (
    <div className="grid gap-6 lg:grid-cols-[1.08fr_0.92fr] lg:gap-8">
      {/* Советы — раскрывающийся список */}
      <div>
        <h3 className="font-display text-lg font-semibold text-ink sm:text-xl">{a.tipsTitle}</h3>
        <ul className="mt-3 space-y-2 lg:space-y-1.5">
          {a.tips.map((tip, i) => {
            const open = openTip === i;
            const btnId = `${uid}-tip-${i}`;
            const regionId = `${uid}-tip-body-${i}`;
            return (
              <li
                key={i}
                className={`${softShapes[i % softShapes.length]} bg-white ring-1 transition-[box-shadow,--tw-ring-color] duration-200 ${
                  open ? "shadow-[0_10px_22px_-16px_rgba(35,51,77,.5)] ring-sky/40" : "ring-ink/[.07] hover:ring-sky/30"
                }`}
              >
                <button
                  id={btnId}
                  type="button"
                  aria-expanded={open}
                  aria-controls={regionId}
                  onClick={() => setOpenTip(open ? null : i)}
                  className="flex min-h-12 w-full items-center gap-3 px-3 py-1.5 text-left lg:min-h-11"
                >
                  <span
                    className="grid h-8 w-8 shrink-0 place-items-center rounded-[50%_50%_50%_14%] font-display text-[15px] font-semibold"
                    style={{ backgroundColor: dropColors[i], color: i % 2 === 1 ? "#23334D" : "#fff" }}
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <span className="min-w-0 flex-1 text-[15px] font-extrabold leading-snug text-ink sm:text-base">{tip.title}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-ink-soft transition-transform duration-200 ${open ? "rotate-180 text-sky-deep" : ""}`}
                    aria-hidden="true"
                  />
                </button>
                <div
                  id={regionId}
                  role="region"
                  aria-labelledby={btnId}
                  aria-hidden={!open}
                  className="grid transition-[grid-template-rows] duration-200 ease-out"
                  style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
                >
                  <div className="min-h-0 overflow-hidden">
                    <p className="pb-3 pl-[3.5rem] pr-4 text-[15px] leading-relaxed text-ink-soft">{tip.text}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Варианты адаптации */}
      <div className="relative rounded-[38px_26px_42px_30px] bg-white p-4 ring-1 ring-ink/[.06] shadow-[0_16px_36px_-26px_rgba(35,51,77,.5)] sm:p-5">
        <Sparkle className="right-5 top-4 h-4 w-4 animate-twinkle" color="#FFD43B" />
        <h3 className="pr-8 font-display text-lg font-semibold text-ink sm:text-xl">{a.variantsTitle}</h3>
        <p className="mt-0.5 text-[13px] font-bold text-ink-soft sm:text-sm">{a.variantsHint}</p>

        <div className="relative mt-3">
          {/* волнистая тропинка между вариантами */}
          <svg viewBox="0 0 300 24" preserveAspectRatio="none" className="deco absolute inset-x-[16%] top-[18px] h-6 w-[68%]" aria-hidden="true">
            <path d="M2 12c25-14 50-14 74 0s50 14 74 0 50-14 74 0 50 14 74 0" fill="none" stroke="#4386EF" strokeOpacity=".3" strokeWidth="3" strokeDasharray="2 7" strokeLinecap="round" />
          </svg>
          <div role="radiogroup" aria-label={a.variantsLabel} className="relative grid grid-cols-3 gap-2">
            {a.variants.map((item, i) => {
              const meta = variantMeta[i];
              const Icon = meta.icon;
              const checked = i === variant;
              return (
                <button
                  key={i}
                  ref={(el) => {
                    nav.refs.current[i] = el;
                  }}
                  type="button"
                  role="radio"
                  aria-checked={checked}
                  tabIndex={checked ? 0 : -1}
                  onClick={() => setVariant(i)}
                  onKeyDown={nav.onKeyDown(i)}
                  className="group flex min-h-[5.5rem] flex-col items-center gap-1.5 rounded-2xl px-1 pb-1 pt-0.5"
                >
                  <span
                    className={`${meta.shape} grid h-[3.25rem] w-[3.25rem] place-items-center transition-[transform,box-shadow] duration-200 group-hover:-translate-y-0.5 sm:h-14 sm:w-14 ${
                      checked ? "scale-105" : ""
                    }`}
                    style={{ backgroundColor: meta.bg, boxShadow: checked ? `0 0 0 3px #fff, 0 0 0 5.5px ${meta.color}, 0 10px 16px -8px ${meta.color}99` : "none" }}
                  >
                    <Icon className="h-6 w-6 sm:h-7 sm:w-7" style={{ color: meta.color }} aria-hidden="true" />
                  </span>
                  <span className={`text-center text-[13px] font-extrabold leading-tight sm:text-sm ${checked ? "text-ink" : "text-ink-soft"}`}>{item.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Описание выбранного варианта — «облачко» с хвостиком к выбранному кружку */}
        <div className="relative mt-3">
          <span
            className="deco absolute -top-2 h-4 w-4 -translate-x-1/2 rotate-45 rounded-[3px] bg-cloud transition-[left] duration-300 ease-out"
            style={{ left: `${16.67 + variant * 33.33}%` }}
            aria-hidden="true"
          />
          <div className="relative rounded-[26px_20px_30px_22px] bg-cloud p-4" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <m.div
                key={variant}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
              >
                <p className="font-display text-[17px] font-semibold text-ink">{v.title}</p>
                <p className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[13px] font-bold text-ink-soft ring-1 ring-ink/[.06]">
                  <Clock3 className="h-3.5 w-3.5 text-sky-deep" aria-hidden="true" />
                  {a.durationLabel}: {v.duration}
                </p>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{v.text}</p>
                <p className="mt-2.5 text-[13px] font-extrabold uppercase tracking-wide text-mint-deep">{a.helpsLabel}</p>
                <ul className="mt-1.5 space-y-1.5">
                  {v.tips.map((tip) => (
                    <li key={tip} className="flex items-start gap-2 text-[15px] leading-snug text-ink">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-mint text-white" aria-hidden="true">
                        <Check className="h-3.5 w-3.5" strokeWidth={3} />
                      </span>
                      {tip}
                    </li>
                  ))}
                </ul>
              </m.div>
            </AnimatePresence>
          </div>
        </div>

        <p className="mt-3 flex items-start gap-2 text-[13px] leading-snug text-ink-soft">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-deep" aria-hidden="true" />
          {a.note}
        </p>
      </div>
    </div>
  );
}

/* ---------------- Что оставить дома ---------------- */

const homeIcons: LucideIcon[] = [Gem, Coins, Scissors, Pill, Smartphone, Candy];
const homeTilts = ["sm:-rotate-[0.8deg]", "sm:rotate-[0.6deg]", "sm:-rotate-[0.4deg]", "sm:rotate-[0.8deg]", "sm:-rotate-[0.6deg]", "sm:rotate-[0.4deg]"];

/** Рюкзачок с улыбкой — в стиле иллюстраций сайта */
function BackpackArt() {
  return (
    <svg viewBox="0 0 120 130" className="h-full w-full" aria-hidden="true" focusable="false">
      <path d="M42 22c0-11 8-18 18-18s18 7 18 18" fill="none" stroke="#D9581A" strokeWidth="7" strokeLinecap="round" />
      <g className="animate-sway" style={{ transformOrigin: "60px 120px", animationDuration: "6s" }}>
        <path d="M22 44c0-14 11-24 25-24h26c14 0 25 10 25 24v62c0 9-7 16-16 16H38c-9 0-16-7-16-16Z" fill="#FF9254" />
        <path d="M34 78c0-5 4-9 9-9h34c5 0 9 4 9 9v24c0 6-4 10-10 10H44c-6 0-10-4-10-10Z" fill="#FFB385" />
        <path d="M34 84h52" stroke="#FF9254" strokeWidth="3" />
        <circle cx="49" cy="50" r="3.4" fill="#23334D" />
        <circle cx="71" cy="50" r="3.4" fill="#23334D" />
        <circle cx="42" cy="59" r="4" fill="#FFD9B8" opacity=".8" />
        <circle cx="78" cy="59" r="4" fill="#FFD9B8" opacity=".8" />
        <path d="M52 58c3.5 4.5 12.5 4.5 16 0" stroke="#23334D" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M60 99s-8-4.8-8-10.2c0-2.6 2-4.6 4.4-4.6 1.6 0 2.9.9 3.6 2.2.7-1.3 2-2.2 3.6-2.2 2.4 0 4.4 2 4.4 4.6C68 94.2 60 99 60 99Z" fill="#fff" />
      </g>
    </svg>
  );
}

function HomePanel() {
  const { t } = useI18n();
  const h = t.parents.home;
  return (
    <div className="grid gap-5 lg:grid-cols-[200px_1fr] lg:gap-8">
      <div className="flex items-center gap-4 lg:flex-col lg:items-start lg:gap-3">
        <div className="relative h-[78px] w-[72px] shrink-0 sm:h-[96px] sm:w-[88px] lg:mx-auto lg:h-[150px] lg:w-[138px]">
          <BackpackArt />
        </div>
        <div>
          <h3 className="font-display text-lg font-semibold text-ink sm:text-xl">{t.parents.tabs.home}</h3>
          <p className="mt-1 text-[15px] leading-relaxed text-ink-soft">{h.intro}</p>
        </div>
      </div>

      <div>
        <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {h.items.map((item, i) => {
            const Icon = homeIcons[i];
            return (
              <li
                key={i}
                className={`${softShapes[i % softShapes.length]} ${homeTilts[i]} flex items-start gap-3 border-2 border-dashed border-tangerine/35 bg-white px-3.5 py-3 transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:rotate-0 hover:border-tangerine/70`}
              >
                {/* иконка в кружке с мягкой «зачёркивающей» линией */}
                <span className="relative grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-full bg-tangerine-soft" aria-hidden="true">
                  <Icon className="h-[22px] w-[22px] text-tangerine-deep" />
                  <span className="absolute left-1/2 top-1/2 h-[2px] w-[120%] -translate-x-1/2 -translate-y-1/2 -rotate-45 rounded-full bg-tangerine-deep/60" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[15px] font-extrabold leading-snug text-ink">{item.title}</span>
                  <span className="mt-0.5 block text-[14px] leading-snug text-ink-soft sm:text-[15px]">{item.text}</span>
                </span>
              </li>
            );
          })}
        </ul>
        <p className="mt-4 flex items-start gap-2 text-[13px] leading-snug text-ink-soft">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-tangerine-deep" aria-hidden="true" />
          {h.note}
        </p>
      </div>
    </div>
  );
}

/* ---------------- 6 ежедневных правил ---------------- */

const ruleMeta: { icon: LucideIcon; bg: string; color: string; shape: string }[] = [
  { icon: AlarmClock, bg: "bg-sky-soft", color: "#2563D4", shape: "blob-a" },
  { icon: Moon, bg: "bg-sun-soft", color: "#B07D00", shape: "blob-b" },
  { icon: Shirt, bg: "bg-mint-soft", color: "#1F8A63", shape: "blob-c" },
  { icon: HeartPulse, bg: "bg-tangerine-soft", color: "#D9581A", shape: "blob-b" },
  { icon: MessageCircleHeart, bg: "bg-sky-soft", color: "#2563D4", shape: "blob-c" },
  { icon: House, bg: "bg-mint-soft", color: "#1F8A63", shape: "blob-a" },
];

function RulesPanel() {
  const { t } = useI18n();
  const r = t.parents.rules;
  return (
    <div>
      <h3 className="font-display text-lg font-semibold text-ink sm:text-xl">{t.parents.tabs.rules}</h3>
      <p className="mt-1 max-w-[40rem] text-[15px] leading-relaxed text-ink-soft">{r.intro}</p>

      <div className="relative mt-4">
        {/* «дорожка дня» между рядами — только на десктопе */}
        <svg viewBox="0 0 1000 20" preserveAspectRatio="none" className="deco absolute inset-x-0 top-1/2 hidden h-5 w-full -translate-y-1/2 lg:block" aria-hidden="true">
          <path d="M0 10c60-12 120-12 180 0s120 12 180 0 120-12 180 0 120 12 180 0 120-12 180 0 60 6 100 4" fill="none" stroke="#65C9A4" strokeOpacity=".45" strokeWidth="3" strokeDasharray="3 9" strokeLinecap="round" />
        </svg>
        <ol className="relative grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-5 lg:gap-y-10">
          {r.items.map((item, i) => {
            const meta = ruleMeta[i];
            const Icon = meta.icon;
            return (
              <li
                key={i}
                className={`${softShapes[(i + 1) % softShapes.length]} group flex items-start gap-3 bg-white/85 p-3 ring-1 ring-ink/[.05] transition-transform duration-200 hover:-translate-y-0.5 lg:bg-white`}
              >
                <span className="relative shrink-0" aria-hidden="true">
                  <span className={`${meta.shape} ${meta.bg} grid h-12 w-12 place-items-center transition-transform duration-200 group-hover:rotate-6`}>
                    <Icon className="h-6 w-6" style={{ color: meta.color }} />
                  </span>
                  <span className="absolute -left-1.5 -top-1.5 grid h-6 w-6 place-items-center rounded-full border-2 border-white bg-sun font-display text-[13px] font-semibold text-ink">
                    {i + 1}
                  </span>
                </span>
                <span className="min-w-0">
                  <span className="block text-[15px] font-extrabold leading-snug text-ink sm:text-base">{item.title}</span>
                  <span className="mt-0.5 block text-[14px] leading-snug text-ink-soft sm:text-[15px]">{item.text}</span>
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

/* ---------------- Секция ---------------- */

/** Пушистый «облачный» край панели */
function CloudEdge({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 34" className={`deco absolute ${className}`} aria-hidden="true" focusable="false">
      <path d="M0 34c4-12 16-19 28-16 4-11 15-18 27-16 8 1 14 6 17 12 6-9 18-14 30-11 11 3 18 12 19 22 5-6 14-9 22-6 9 3 14 9 15 15H0Z" fill="#F5F9FF" />
    </svg>
  );
}

export function Parents() {
  const { t, lang } = useI18n();
  const p = t.parents;
  const uid = useId();
  const [active, setActive] = useState(0);
  const nav = useArrowNav(tabs.length, setActive);
  const current = tabs[active];

  return (
    <section id="parents" aria-labelledby="parents-title" className="relative overflow-hidden bg-white py-12 sm:py-14 lg:py-12 xl:py-14">
      <Cloud className="right-[4%] top-6 h-7 w-14 animate-drift lg:h-10 lg:w-20" color="#DBE8FD" />
      <Star className="left-[46%] top-10 hidden h-5 w-5 animate-twinkle lg:block" color="#FFD43B" />
      <Heart className="bottom-6 left-[3%] h-4 w-4 animate-float lg:h-6 lg:w-6" color="#FF9254" />
      <div className="deco absolute -left-24 top-1/3 h-64 w-64 rounded-full bg-sky-soft/60 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6">
        <div className="flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
          <Reveal>
            <SectionTitle id="parents-title" eyebrow={p.eyebrow} title={p.title} accent="#4386EF" />
          </Reveal>
          <Reveal delay={0.04}>
            <p className="text-[15px] font-semibold text-ink-soft lg:mb-3 lg:max-w-[20rem] lg:text-right">{p.subtitle}</p>
          </Reveal>
        </div>

        {/* Вкладки категорий */}
        <Reveal delay={0.06} className="mt-4 lg:mt-5">
          <div
            role="tablist"
            aria-label={p.tabsLabel}
            className="grid grid-cols-3 gap-1.5 rounded-[26px_20px_28px_22px] bg-cloud p-1.5 ring-1 ring-sky-soft lg:gap-2 lg:rounded-full"
          >
            {tabs.map((tab, i) => {
              const Icon = tab.icon;
              const selected = i === active;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    nav.refs.current[i] = el;
                  }}
                  id={`${uid}-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={selected ? `${uid}-panel` : undefined}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(i)}
                  onKeyDown={nav.onKeyDown(i)}
                  className={`relative isolate flex min-h-[4.25rem] flex-col items-center justify-center gap-1 px-1.5 py-2 text-center transition-colors duration-200 lg:min-h-14 lg:flex-row lg:justify-start lg:gap-3 lg:px-4 lg:text-left ${
                    selected ? "text-ink" : "text-ink-soft hover:text-ink"
                  }`}
                >
                  {selected && (
                    <m.span
                      layoutId="parents-tab-active"
                      className="absolute inset-0 -z-10 rounded-[22px_16px_24px_18px] bg-white lg:rounded-full"
                      style={{ boxShadow: `0 4px 0 ${tab.color}` }}
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span
                    className={`${i === 0 ? "blob-a" : i === 1 ? "blob-b" : "blob-c"} grid h-9 w-9 shrink-0 place-items-center transition-transform duration-200 lg:h-10 lg:w-10 ${
                      selected ? `${tab.chip} scale-105` : "bg-white text-ink-soft"
                    }`}
                    aria-hidden="true"
                  >
                    <Icon className="h-[18px] w-[18px] lg:h-5 lg:w-5" />
                  </span>
                  <span className="text-[13px] font-extrabold leading-tight min-[400px]:text-sm lg:text-[15px] xl:text-base">
                    <span className="lg:hidden">{shortTabs[lang][tab.id]}</span>
                    <span className="hidden lg:inline">{p.tabs[tab.id]}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Содержимое активной категории */}
        <Reveal delay={0.08} className="relative mt-6 lg:mt-7">
          <CloudEdge className="-top-[22px] right-[8%] h-[26px] w-[140px] lg:h-[34px] lg:w-[180px]" />
          <CloudEdge className="-top-[16px] left-[10%] hidden h-[20px] w-[106px] -scale-x-100 sm:block" />
          <div className="relative overflow-hidden rounded-[40px_28px_46px_32px] bg-cloud p-4 sm:p-6 lg:p-7">
            {/* цветной акцент меняется вместе с категорией */}
            <span
              className="deco blob-a absolute -bottom-16 -right-12 h-44 w-44 opacity-25 transition-colors duration-300"
              style={{ backgroundColor: current.color }}
              aria-hidden="true"
            />
            <AnimatePresence mode="wait" initial={false}>
              <m.div
                key={current.id}
                id={`${uid}-panel`}
                role="tabpanel"
                aria-labelledby={`${uid}-tab-${current.id}`}
                tabIndex={0}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="relative rounded-[28px]"
              >
                {current.id === "adaptation" && <AdaptationPanel />}
                {current.id === "home" && <HomePanel />}
                {current.id === "rules" && <RulesPanel />}
              </m.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
