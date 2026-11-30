/**
 * Оригинальные маскоты «Яркого будущего»: девочка Нұрай и мальчик Болат.
 * Чистый SVG + CSS-анимации (покачивание со squash & stretch, взмах руки,
 * моргание, follow-through косичек). Видимы сразу — никаких задержек появления.
 */
import type { CSSProperties } from "react";

interface MascotProps {
  variant: "girl" | "boy";
  className?: string;
  style?: CSSProperties;
}

const SKIN = "#FFD9B8";
const INK = "#23334D";

export function Mascot({ variant, className = "", style }: MascotProps) {
  return (
    <span className={`deco mascot block ${className}`} style={style} aria-hidden="true">
      {variant === "girl" ? <Girl /> : <Boy />}
    </span>
  );
}

function Face({ cx }: { cx: number }) {
  return (
    <g>
      <g className="mascot-blink" style={{ transformOrigin: `${cx}px 58px` }}>
        <ellipse cx={cx - 9} cy="58" rx="3.6" ry="4.4" fill={INK} />
        <ellipse cx={cx + 9} cy="58" rx="3.6" ry="4.4" fill={INK} />
        <circle cx={cx - 7.8} cy="56.4" r="1.3" fill="#fff" />
        <circle cx={cx + 10.2} cy="56.4" r="1.3" fill="#fff" />
      </g>
      <ellipse cx={cx - 15} cy="67" rx="5" ry="3.2" fill="#FF9254" opacity=".45" />
      <ellipse cx={cx + 15} cy="67" rx="5" ry="3.2" fill="#FF9254" opacity=".45" />
      <path d={`M${cx - 6} 67c2.5 4.5 9.5 4.5 12 0`} stroke={INK} strokeWidth="2.6" strokeLinecap="round" fill="none" />
    </g>
  );
}

function Girl() {
  return (
    <svg viewBox="0 0 120 170" className="mascot-body h-full w-full overflow-visible">
      {/* shadow */}
      <ellipse className="mascot-shadow" cx="60" cy="164" rx="26" ry="4.5" fill={INK} opacity=".12" />
      <g className="mascot-bob">
        {/* legs */}
        <rect x="47" y="128" width="9" height="26" rx="4.5" fill={SKIN} />
        <rect x="64" y="128" width="9" height="26" rx="4.5" fill={SKIN} />
        <path d="M43 154h15v4a4 4 0 0 1-4 4h-9a2 2 0 0 1-2-2Z" fill="#4386EF" />
        <path d="M62 154h15v6a2 2 0 0 1-2 2h-9a4 4 0 0 1-4-4Z" fill="#4386EF" />
        {/* left arm */}
        <path d="M38 98c-8 6-12 14-12 22" stroke={SKIN} strokeWidth="8" strokeLinecap="round" fill="none" />
        {/* dress */}
        <path d="M44 88h32l14 46c1 4-2 6-5 6H35c-3 0-6-2-5-6Z" fill="#FFD43B" />
        <path d="M33 128c9 4 45 4 54 0" stroke="#FF9254" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M60 100l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8Z" fill="#FF9254" />
        {/* waving arm + star wand */}
        <g className="mascot-wave" style={{ transformOrigin: "80px 96px" }}>
          <path d="M80 96c8-6 14-14 16-24" stroke={SKIN} strokeWidth="8" strokeLinecap="round" fill="none" />
          <path d="M96 72l-2-14" stroke="#4386EF" strokeWidth="3" strokeLinecap="round" />
          <path d="M93 46l2.8 5.6 6.2.9-4.5 4.4 1 6.2-5.5-2.9-5.5 2.9 1-6.2-4.5-4.4 6.2-.9Z" fill="#FFD43B" stroke="#FF9254" strokeWidth="1.5" strokeLinejoin="round" />
        </g>
        {/* pigtails with follow-through */}
        <g className="mascot-tail-l" style={{ transformOrigin: "30px 50px" }}>
          <circle cx="22" cy="56" r="11" fill="#8A4B2A" />
          <circle cx="16" cy="70" r="8" fill="#8A4B2A" />
        </g>
        <g className="mascot-tail-r" style={{ transformOrigin: "90px 50px" }}>
          <circle cx="98" cy="56" r="11" fill="#8A4B2A" />
          <circle cx="104" cy="70" r="8" fill="#8A4B2A" />
        </g>
        <circle cx="30" cy="47" r="5" fill="#65C9A4" />
        <circle cx="90" cy="47" r="5" fill="#65C9A4" />
        {/* head */}
        <circle cx="60" cy="58" r="31" fill={SKIN} />
        <path d="M29 56c0-22 14-33 31-33s31 11 31 33c-6-10-17-16-31-16-6 7-18 13-31 16Z" fill="#8A4B2A" />
        <Face cx={60} />
      </g>
    </svg>
  );
}

function Boy() {
  return (
    <svg viewBox="0 0 120 170" className="mascot-body h-full w-full overflow-visible">
      <ellipse className="mascot-shadow" cx="60" cy="164" rx="26" ry="4.5" fill={INK} opacity=".12" />
      <g className="mascot-bob">
        {/* legs */}
        <rect x="47" y="126" width="10" height="28" rx="5" fill={SKIN} />
        <rect x="63" y="126" width="10" height="28" rx="5" fill={SKIN} />
        <path d="M42 154h16v4a4 4 0 0 1-4 4h-10a2 2 0 0 1-2-2Z" fill="#FF9254" />
        <path d="M62 154h16v6a2 2 0 0 1-2 2H66a4 4 0 0 1-4-4Z" fill="#FF9254" />
        {/* shorts */}
        <path d="M42 116h36l2 16H64l-4-6-4 6H40Z" fill="#65C9A4" />
        {/* left arm holding paper plane */}
        <path d="M40 96c-8 6-11 14-10 22" stroke={SKIN} strokeWidth="8" strokeLinecap="round" fill="none" />
        <path d="M14 118l26-6-14 14-2-6Z" fill="#fff" stroke="#4386EF" strokeWidth="2" strokeLinejoin="round" />
        {/* t-shirt */}
        <path d="M42 88h36c4 0 6 3 6 6v24H36V94c0-3 2-6 6-6Z" fill="#4386EF" />
        <path d="M60 97l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8Z" fill="#FFD43B" />
        {/* waving arm */}
        <g className="mascot-wave" style={{ transformOrigin: "80px 94px" }}>
          <path d="M80 94c8-6 13-15 14-25" stroke={SKIN} strokeWidth="8" strokeLinecap="round" fill="none" />
          <circle cx="94" cy="66" r="6" fill={SKIN} />
        </g>
        {/* head */}
        <circle cx="60" cy="58" r="31" fill={SKIN} />
        <circle cx="29.5" cy="60" r="5" fill={SKIN} />
        <circle cx="90.5" cy="60" r="5" fill={SKIN} />
        {/* cap */}
        <path d="M29 52c0-20 14-29 31-29s31 9 31 29Z" fill="#FF9254" />
        <path d="M60 52h40c4 0 4 6 0 6H62Z" fill="#E06F2F" />
        <circle cx="60" cy="24" r="4" fill="#FFD43B" />
        <path d="M36 52c4-3 8-4 12-2" stroke="#5A3B22" strokeWidth="5" strokeLinecap="round" />
        <Face cx={60} />
      </g>
    </svg>
  );
}
