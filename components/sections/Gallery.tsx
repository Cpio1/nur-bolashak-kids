"use client";

import { AnimatePresence, m } from "framer-motion";
import { Expand, Images } from "lucide-react";
import { useRef, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { asset } from "@/lib/base-path";
import { siteConfig } from "@/lib/site-config";
import { Reveal } from "@/components/ui/AnimatedSection";
import { Balloon, Cloud, Star } from "@/components/ui/DecorativeShapes";
import { GalleryLightbox } from "@/components/ui/GalleryLightbox";
import { SectionTitle } from "@/components/ui/SectionTitle";

/** Ритм «живой» сетки: некоторые фото крупнее. Повторяется каждые 8 фото = ровно 12 ячеек (3 ряда по 4 / 4 ряда по 3) без «дыр». */
const spanPattern = [
  "col-span-2 sm:row-span-2",
  "",
  "sm:row-span-2",
  "",
  "",
  "",
  "",
  "col-span-2 sm:col-span-1",
];
const radii = ["rounded-[28px_18px_30px_20px]", "rounded-[18px_28px_20px_30px]", "rounded-[24px]", "rounded-[30px_20px_24px_18px]"];

export function Gallery() {
  const { t, l } = useI18n();
  const photos = siteConfig.gallery;
  const [expanded, setExpanded] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const limit = siteConfig.galleryPreviewCount;
  const visible = expanded ? photos : photos.slice(0, limit);

  return (
    <section ref={sectionRef} id="gallery" aria-labelledby="gallery-title" className="relative overflow-hidden bg-cloud py-14 sm:py-16 lg:py-[4.5rem]">
      <div className="wave-top bg-white" aria-hidden="true" />
      <Cloud className="left-[5%] top-10 h-6 w-12 animate-drift lg:h-9 lg:w-[72px]" />
      <Balloon className="right-[4%] top-8 h-11 w-6 animate-float lg:h-16 lg:w-8" color="#FFD43B" />
      <Star className="right-[30%] top-12 hidden h-5 w-5 animate-twinkle lg:block" color="#4386EF" />

      <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6">
        <Reveal>
          <SectionTitle id="gallery-title" eyebrow={t.gallery.eyebrow} title={t.gallery.title} accent="#4386EF" align="center" />
        </Reveal>

        {photos.length > 0 && (
          <>
            <ul className="mt-7 grid grid-flow-dense auto-rows-[118px] grid-cols-2 gap-2.5 min-[400px]:auto-rows-[132px] sm:auto-rows-[140px] sm:grid-cols-3 sm:gap-3 lg:mt-9 lg:auto-rows-[160px] lg:grid-cols-4 lg:gap-4 xl:auto-rows-[180px]">
              <AnimatePresence initial={false}>
                {visible.map((p, i) => (
                  <m.li
                    key={p.src}
                    layout
                    initial={{ opacity: 0, scale: 0.94 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className={`${spanPattern[i % spanPattern.length]} min-w-0 ${
                      // на телефоне превью короче на одно фото — сетка 2×4 без «дыр» и в пределах экрана
                      !expanded && i === limit - 1 ? "max-sm:hidden" : ""
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setIndex(i)}
                      aria-label={`${t.gallery.open}: ${l(p.alt)}`}
                      className={`group relative block h-full w-full overflow-hidden bg-sky-soft ${radii[i % radii.length]} focus-visible:outline-offset-2`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={asset(p.src)}
                        alt={l(p.alt)}
                        width={p.width}
                        height={p.height}
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                        style={{ objectPosition: p.position ?? "50% 50%" }}
                      />
                      <span className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" aria-hidden="true" />
                      <span className="absolute bottom-2.5 right-2.5 grid h-9 w-9 scale-75 place-items-center rounded-full bg-white/95 text-ink opacity-0 shadow transition-all duration-300 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100" aria-hidden="true">
                        <Expand className="h-4 w-4" />
                      </span>
                    </button>
                  </m.li>
                ))}
              </AnimatePresence>
            </ul>

            {photos.length > limit && (
              <div className="mt-6 flex justify-center lg:mt-7">
                <m.button
                  type="button"
                  onClick={() => {
                    if (expanded) sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
                    setExpanded((v) => !v);
                  }}
                  aria-expanded={expanded}
                  whileHover={{ y: -2 }}
                  whileTap={{ y: 3, scale: 0.98 }}
                  className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-sky-deep px-6 font-extrabold text-white shadow-[0_6px_0_#1B4FAE] transition-colors hover:bg-[#2c6fe0]"
                >
                  <Images className="h-5 w-5" aria-hidden="true" />
                  {expanded ? t.gallery.showLess : `${t.gallery.showAll} (${photos.length})`}
                </m.button>
              </div>
            )}

            <GalleryLightbox photos={photos} index={index} onClose={() => setIndex(null)} onChange={setIndex} />
          </>
        )}
      </div>
      <div className="wave-bottom bg-white" aria-hidden="true" />
    </section>
  );
}
