"use client";

import { m } from "framer-motion";
import { BookOpen, Clock3, Languages, Palette, Puzzle, Shapes, Sparkles, type LucideIcon } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { siteConfig } from "@/lib/site-config";
import { Reveal } from "@/components/ui/AnimatedSection";
import { Balloon, Cloud, Rainbow, Star } from "@/components/ui/DecorativeShapes";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { SectionTitle } from "@/components/ui/SectionTitle";

type GroupId = "young" | "older";

const themes: Record<
  GroupId,
  {
    card: string;
    ring: string;
    ageBg: string;
    ageText: string;
    chip: string;
    accent: string;
    shape: string;
    tilt: string;
    icons: LucideIcon[];
    pattern: string;
  }
> = {
  young: {
    card: "bg-gradient-to-br from-sun-soft via-white to-sky-soft",
    ring: "ring-sun/70",
    ageBg: "bg-sun",
    ageText: "text-ink",
    chip: "bg-sky text-white",
    accent: "#4386EF",
    shape: "rounded-[40px_28px_44px_30px]",
    tilt: "lg:-rotate-1",
    icons: [Shapes, Puzzle, Sparkles],
    pattern: "#FFD43B",
  },
  older: {
    card: "bg-gradient-to-br from-mint-soft via-white to-tangerine-soft",
    ring: "ring-mint/70",
    ageBg: "bg-tangerine",
    ageText: "text-ink",
    chip: "bg-mint-deep text-white",
    accent: "#1F8A63",
    shape: "rounded-[28px_44px_30px_40px]",
    tilt: "lg:rotate-1",
    icons: [BookOpen, Palette, Sparkles],
    pattern: "#65C9A4",
  },
};

function GroupIllustration({ id }: { id: GroupId }) {
  const th = themes[id];
  const [A, B, C] = th.icons;
  return (
    <div className="relative h-full w-full" aria-hidden="true">
      <svg viewBox="0 0 200 140" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
        <rect width="200" height="140" fill={id === "young" ? "#E3EEFF" : "#E4F7EF"} />
        <circle cx="168" cy="26" r="16" fill={id === "young" ? "#FFD43B" : "#FF9254"} opacity=".9" />
        <path d="M0 108c40-22 90-26 130-10s54 8 70-2v44H0Z" fill={th.pattern} opacity=".55" />
        <path d="M0 122c50-14 100-12 140 0s50 6 60 0v18H0Z" fill={th.pattern} />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center gap-3 pb-4">
        <span className="grid h-11 w-11 -rotate-6 place-items-center rounded-2xl bg-white text-ink shadow-[0_4px_0_rgba(35,51,77,.12)] sm:h-12 sm:w-12">
          <A className="h-6 w-6" style={{ color: th.accent }} />
        </span>
        <span className="grid h-14 w-14 place-items-center rounded-[20px] bg-white shadow-[0_5px_0_rgba(35,51,77,.12)] sm:h-16 sm:w-16">
          <B className="h-8 w-8" style={{ color: id === "young" ? "#FF9254" : "#4386EF" }} />
        </span>
        <span className="grid h-11 w-11 rotate-6 place-items-center rounded-2xl bg-white shadow-[0_4px_0_rgba(35,51,77,.12)] sm:h-12 sm:w-12">
          <C className="h-6 w-6" style={{ color: id === "young" ? "#65C9A4" : "#FFB800" }} />
        </span>
      </div>
    </div>
  );
}

export function Groups() {
  const { t, l } = useI18n();

  return (
    <section id="groups" aria-labelledby="groups-title" className="relative overflow-hidden bg-cloud py-14 sm:py-16 lg:py-[4.5rem]">
      <div className="wave-top bg-white" aria-hidden="true" />
      <Cloud className="right-[6%] top-10 h-6 w-12 animate-drift lg:h-10 lg:w-20" />
      <Cloud className="left-[3%] bottom-10 hidden h-8 w-16 animate-drift [animation-delay:-6s] lg:block" />
      <Star className="left-[44%] top-14 hidden h-6 w-6 animate-twinkle lg:block" color="#FF9254" />

      <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionTitle id="groups-title" eyebrow={t.groups.eyebrow} title={t.groups.title} accent="#FF9254" />
          </Reveal>
          <Reveal delay={0.05}>
            <p className="max-w-md text-[15px] leading-relaxed text-ink-soft sm:text-base lg:pb-4 lg:text-right">{t.groups.subtitle}</p>
          </Reveal>
        </div>

        <div className="mt-7 grid gap-6 md:grid-cols-2 lg:mt-9 lg:gap-8">
          {siteConfig.groups.map((g, i) => {
            const id = g.id as GroupId;
            const th = themes[id];
            const tx = t.groups.items[id];
            const name = g.officialName ? l(g.officialName) : tx.name;
            return (
              <Reveal key={g.id} delay={i * 0.08}>
                <m.article
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 18 }}
                  className={`relative h-full ${th.shape} ${th.card} ${th.tilt} p-3 ring-2 ${th.ring} shadow-[0_20px_40px_-28px_rgba(35,51,77,.5)] sm:p-4`}
                  aria-labelledby={`group-${g.id}`}
                >
                  {/* картинка/фото группы */}
                  <div className="relative">
                    <PhotoFrame
                      photo={g.photo}
                      fallback={<GroupIllustration id={id} />}
                      sizes="(min-width: 768px) 45vw, 92vw"
                      className={`aspect-[16/8] w-full ${id === "young" ? "rounded-[30px_20px_34px_22px]" : "rounded-[20px_30px_22px_34px]"}`}
                    />
                    {/* возраст — «наклейка» */}
                    <div
                      className={`blob-a absolute -bottom-6 ${id === "young" ? "left-4" : "right-4"} grid h-[74px] w-[86px] place-items-center ${th.ageBg} ${th.ageText} border-4 border-white shadow-[0_6px_0_rgba(35,51,77,.1)] sm:h-[84px] sm:w-[98px]`}
                    >
                      <span className="text-center leading-none">
                        <span className="block font-display text-[1.45rem] font-semibold tabular-nums sm:text-[1.7rem]">
                          {g.ageFrom}–{g.ageTo}
                        </span>
                        <span className="mt-0.5 block text-[12px] font-extrabold">{tx.age.replace(/^[\d–\s]+/, "")}</span>
                      </span>
                    </div>
                    {id === "young" ? (
                      <Balloon className="-top-3 right-4 h-12 w-6 animate-float lg:h-14 lg:w-7" color="#4386EF" />
                    ) : (
                      <Rainbow className="-top-3 left-4 h-7 w-12 lg:h-9 lg:w-16" />
                    )}
                  </div>

                  <div className="px-1 pb-1 pt-9 sm:px-2 sm:pt-10">
                    <h3 id={`group-${g.id}`} className="font-display text-xl font-semibold text-ink [overflow-wrap:anywhere] [text-wrap:balance] sm:text-[1.4rem]">
                      {name}
                    </h3>
                    <p className="mt-1 text-[15px] font-semibold text-ink-soft">{tx.tagline}</p>

                    <ul className="mt-4 grid grid-cols-1 gap-2 min-[360px]:grid-cols-3">
                      {[
                        { icon: Sparkles, label: t.groups.ageLabel, value: tx.age },
                        { icon: Languages, label: t.groups.languageLabel, value: t.groups.languageValue },
                        { icon: Clock3, label: t.groups.hoursLabel, value: t.hero.hours },
                      ].map((row, k) => (
                        <li
                          key={k}
                          className="flex items-center gap-2.5 rounded-2xl bg-white/80 px-3 py-2 ring-1 ring-ink/5 min-[360px]:flex-col min-[360px]:items-start min-[360px]:gap-1 min-[360px]:px-2.5 lg:flex-row lg:items-center lg:gap-2.5"
                        >
                          <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${th.chip}`}>
                            <row.icon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <span className="min-w-0 leading-tight">
                            <span className="block text-[12px] font-bold text-ink-soft">{row.label}</span>
                            <span className="block text-[14px] font-extrabold tabular-nums sm:text-[15px]">{row.value}</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </m.article>
              </Reveal>
            );
          })}
        </div>
      </div>
      <div className="wave-bottom bg-white" aria-hidden="true" />
    </section>
  );
}
