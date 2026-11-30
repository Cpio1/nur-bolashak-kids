"use client";

import { BookOpen, Music, Palette, PersonStanding, Puzzle, Volleyball, type LucideIcon } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { siteConfig, type Activity } from "@/lib/site-config";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/AnimatedSection";
import { SectionTitle } from "@/components/ui/SectionTitle";

const icons: Record<NonNullable<Activity["icon"]>, LucideIcon> = {
  music: Music,
  palette: Palette,
  ball: Volleyball,
  book: BookOpen,
  puzzle: Puzzle,
  dance: PersonStanding,
};

const tints = [
  { bg: "bg-sky-soft", chip: "bg-sky text-white", shape: "blob-a" },
  { bg: "bg-sun-soft", chip: "bg-sun text-ink", shape: "blob-b" },
  { bg: "bg-mint-soft", chip: "bg-mint text-ink", shape: "blob-c" },
  { bg: "bg-tangerine-soft", chip: "bg-tangerine text-ink", shape: "blob-a" },
];

/**
 * Дополнительные занятия / кружки.
 * Пока в site-config.activities пусто — компонент ничего не выводит,
 * поэтому пустой раздел на сайте не появится. Чтобы включить — добавьте
 * реальные занятия в siteConfig.activities (и при желании пункт меню).
 */
export function Activities() {
  const { t, l } = useI18n();
  const items = siteConfig.activities;
  if (items.length === 0) return null;

  return (
    <section id="activities" aria-labelledby="activities-title" className="relative overflow-hidden bg-cloud py-12 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <Reveal>
          <SectionTitle id="activities-title" eyebrow={t.activities.eyebrow} title={t.activities.title} accent="#FFD43B" />
        </Reveal>
        <Stagger className="mt-7 flex flex-wrap gap-3 lg:gap-4">
          {items.map((a, i) => {
            const Icon = icons[a.icon ?? "puzzle"];
            const tint = tints[i % tints.length];
            return (
              <StaggerItem key={i} className={`${tint.shape} ${tint.bg} flex max-w-full items-start gap-3 px-4 py-3 sm:max-w-[22rem]`}>
                <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${tint.chip}`}>
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>
                  <h3 className="font-display text-lg font-semibold">{l(a.title)}</h3>
                  {a.description && <p className="mt-0.5 text-[15px] text-ink-soft">{l(a.description)}</p>}
                </span>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
