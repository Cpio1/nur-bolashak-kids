"use client";

import { m } from "framer-motion";

interface LogoProps {
  href: string;
  onClick?: (e: React.MouseEvent) => void;
  label: string;
  light?: boolean;
}

/** Стилизованное название «Нұр Болашақ». Клик возвращает к главной секции. */
export function Logo({ href, onClick, label, light = false }: LogoProps) {
  return (
    <m.a
      href={href}
      onClick={onClick}
      aria-label={label}
      whileHover="hover"
      whileTap={{ scale: 0.96 }}
      className="group inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-2xl pr-1 min-[380px]:gap-2"
    >
      <m.svg
        viewBox="0 0 64 64"
        className="h-8 w-8 shrink-0 lg:h-10 lg:w-10"
        aria-hidden="true"
        variants={{ hover: { rotate: 20, scale: 1.08 } }}
        transition={{ type: "spring", stiffness: 300, damping: 12 }}
      >
        <rect width="64" height="64" rx="20" fill="#4386EF" />
        <g stroke="#FFD43B" strokeWidth="4" strokeLinecap="round">
          <path d="M32 9v6M32 49v6M9 32h6M49 32h6M15.7 15.7l4.2 4.2M44.1 44.1l4.2 4.2M15.7 48.3l4.2-4.2M44.1 19.9l4.2-4.2" />
        </g>
        <circle cx="32" cy="32" r="12" fill="#FFD43B" />
        <path d="M27 31.5c.6 3 2.6 4.5 5 4.5s4.4-1.5 5-4.5" fill="none" stroke="#23334D" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="28" cy="28" r="1.8" fill="#23334D" />
        <circle cx="36" cy="28" r="1.8" fill="#23334D" />
      </m.svg>
      <span className="font-display text-[15px] font-semibold leading-none whitespace-nowrap min-[380px]:text-[17px] lg:text-[19px]" aria-hidden="true">
        <span className={light ? "text-sun" : "text-sky-deep"}>Нұр</span>{" "}
        <span className={light ? "text-white" : "text-tangerine-deep"}>Болашақ</span>
      </span>
    </m.a>
  );
}
