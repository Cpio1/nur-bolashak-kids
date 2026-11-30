"use client";

import { m } from "framer-motion";
import { Baby, Clock3, Languages, UsersRound, UtensilsCrossed, type LucideIcon } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { siteConfig } from "@/lib/site-config";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/AnimatedSection";
import { Cloud, Dots, Heart, Sparkle } from "@/components/ui/DecorativeShapes";
import { PlayroomScene } from "@/components/ui/Illustrations";
import { Mascot } from "@/components/ui/Mascot";
import { PhotoFrame } from "@/components/ui/PhotoFrame";
import { SectionTitle } from "@/components/ui/SectionTitle";

type StatKey = "groups" | "ages" | "meals" | "language" | "hours";

const stats: { key: StatKey; icon: LucideIcon; bg: string; chip: string; shape: string; tilt: string }[] = [
  { key: "groups", icon: UsersRound, bg: "bg-sky-soft", chip: "bg-sky text-white", shape: "blob-a", tilt: "-rotate-2" },
  { key: "ages", icon: Baby, bg: "bg-sun-soft", chip: "bg-sun text-ink", shape: "blob-b", tilt: "rotate-1" },
  { key: "meals", icon: UtensilsCrossed, bg: "bg-tangerine-soft", chip: "bg-tangerine text-ink", shape: "blob-c", tilt: "-rotate-1" },
  { key: "language", icon: Languages, bg: "bg-mint-soft", chip: "bg-mint text-ink", shape: "blob-b", tilt: "rotate-2" },
  { key: "hours", icon: Clock3, bg: "bg-sky-soft", chip: "bg-sky-deep text-white", shape: "blob-a", tilt: "-rotate-1" },
];

export function About() {
  const { t } = useI18n();

  return (
    <section id="about" aria-labelledby="about-title" className="relative overflow-hidden bg-white py-12 sm:py-14 lg:py-16">
      <Dots className="right-4 top-6 h-5 w-9 opacity-70 lg:right-10 lg:top-10 lg:h-9 lg:w-16" />
      <Sparkle className="left-[48%] top-8 hidden h-5 w-5 animate-twinkle lg:block" color="#FFD43B" />
      <Heart className="bottom-8 right-[8%] h-4 w-4 animate-float lg:h-7 lg:w-7" />

      <div className="mx-auto grid max-w-[1240px] items-center gap-8 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 xl:gap-16">
        {/* Фото */}
        <Reveal className="relative mx-auto w-full max-w-[360px] sm:max-w-[440px] lg:max-w-none">
          <div className="relative pl-2 pr-6 pt-2 sm:pr-8">
            <div className="blob-c deco absolute bottom-[-10px] left-6 right-0 top-6 bg-mint/70" aria-hidden="true" />
            <PhotoFrame
              photo={siteConfig.images.about}
              fallback={<PlayroomScene />}
              sizes="(min-width: 1024px) 480px, 90vw"
              className="blob-c relative aspect-[5/4] w-full border-[5px] border-white shadow-[0_18px_40px_-20px_rgba(35,51,77,.45)] lg:aspect-[6/5]"
            />
          </div>
          <Cloud className="-left-1 -top-2 h-6 w-12 animate-drift lg:-left-4 lg:h-10 lg:w-20" color="#DBE8FD" />
          <Mascot variant="boy" className="absolute -bottom-3 right-0 h-[84px] w-[60px] sm:h-[104px] sm:w-[74px] lg:-right-3 lg:h-[132px] lg:w-[94px]" />
        </Reveal>

        {/* Текст + показатели */}
        <div>
          <Reveal>
            <SectionTitle id="about-title" eyebrow={t.about.eyebrow} title={t.about.title} accent="#4386EF" />
          </Reveal>
          <Reveal delay={0.05} className="mt-4 max-w-[38rem] space-y-2.5 text-[15px] leading-relaxed text-ink-soft sm:text-base lg:text-[17px]">
            <p>{t.about.p1}</p>
            <p>{t.about.p2}</p>
          </Reveal>

          <Stagger className="mt-6 flex flex-wrap gap-2.5 sm:gap-3 lg:mt-7">
            {stats.map(({ key, icon: Icon, bg, chip, shape, tilt }) => {
              const s = t.about.stats[key];
              return (
                <StaggerItem key={key} className={`${key === "hours" || key === "ages" ? "grow" : ""} min-[480px]:grow-0`}>
                  <m.div
                    whileHover={{ y: -4, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 380, damping: 16 }}
                    className={`${shape} ${bg} ${tilt} flex h-full items-center gap-2.5 px-3.5 py-2.5 sm:gap-3 sm:px-4 sm:py-3`}
                  >
                    <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full sm:h-10 sm:w-10 ${chip}`}>
                      <Icon className="h-[18px] w-[18px] sm:h-5 sm:w-5" aria-hidden="true" />
                    </span>
                    <span className="leading-tight">
                      <span className="block font-display text-[17px] font-semibold tabular-nums sm:text-lg lg:text-xl">{s.value}</span>
                      <span className="block text-[13px] font-bold text-ink-soft sm:text-sm">{s.label}</span>
                    </span>
                  </m.div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
