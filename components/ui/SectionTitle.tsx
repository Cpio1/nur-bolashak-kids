import type { ReactNode } from "react";
import { Squiggle } from "./DecorativeShapes";

interface SectionTitleProps {
  eyebrow: string;
  title: ReactNode;
  id?: string;
  align?: "left" | "center";
  accent?: string;
  className?: string;
}

/** Единый стиль заголовков секций: цветная метка + H2 с волнистой линией */
export function SectionTitle({ eyebrow, title, id, align = "left", accent = "#4386EF", className = "" }: SectionTitleProps) {
  const center = align === "center";
  return (
    <div className={`${center ? "text-center" : ""} ${className}`}>
      <p
        className={`mb-2 inline-flex items-center gap-2 rounded-full px-3 py-1 text-[13px] font-extrabold tracking-wide lg:text-sm`}
        style={{ backgroundColor: `${accent}1f`, color: "#23334D" }}
      >
        <span className="h-2 w-2 rounded-full" style={{ backgroundColor: accent }} aria-hidden="true" />
        {eyebrow}
      </p>
      <h2
        id={id}
        className="font-display text-[1.45rem] font-semibold leading-[1.2] text-balance text-ink sm:text-[1.7rem] lg:text-[2.05rem]"
      >
        {title}
      </h2>
      <span className={`relative mt-2 block h-3 w-24 ${center ? "mx-auto" : ""}`} aria-hidden="true">
        <Squiggle className="inset-0 h-3 w-24" color={accent} />
      </span>
    </div>
  );
}
