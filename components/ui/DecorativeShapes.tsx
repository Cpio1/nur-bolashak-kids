/**
 * Небольшие декоративные SVG-фигурки. Все — aria-hidden и pointer-events: none.
 * Размер задаётся классами (w-*, h-*), позиция — абсолютная внутри секции.
 * Анимации — CSS (лёгкие, отключаются при prefers-reduced-motion).
 */
import type { CSSProperties } from "react";

interface ShapeProps {
  className?: string;
  style?: CSSProperties;
  color?: string;
}

const base = "deco absolute block";

export function Cloud({ className = "", style, color = "#FFFFFF" }: ShapeProps) {
  return (
    <svg viewBox="0 0 120 64" className={`${base} ${className}`} style={style} aria-hidden="true" focusable="false">
      <path
        d="M28 58h66c12 0 22-8.5 22-19.5S106 19 94 19c-1.6 0-3.1.2-4.6.5C85.5 9.2 75.7 2 64 2 51.4 2 41 10.4 38.3 21.6 36.6 21 34.8 20.7 33 20.7 21.6 20.7 12 29.2 12 39.5 4.9 41.2 0 46 0 51.5 0 55 2 58 6 58h22Z"
        fill={color}
      />
    </svg>
  );
}

export function Star({ className = "", style, color = "#FFD43B" }: ShapeProps) {
  return (
    <svg viewBox="0 0 48 48" className={`${base} ${className}`} style={style} aria-hidden="true" focusable="false">
      <path
        d="M24 3.5c1.3 0 2.4.8 2.9 2l4.3 10.1 10.9 1c1.3.1 2.4 1 2.8 2.2.4 1.3 0 2.6-1 3.4l-8.3 7.2 2.5 10.7c.3 1.3-.2 2.6-1.2 3.3-1.1.8-2.4.8-3.5.2L24 38l-9.4 5.6c-1.1.7-2.5.6-3.5-.2-1-.8-1.5-2.1-1.2-3.3l2.5-10.7-8.3-7.2c-1-.9-1.4-2.2-1-3.4.4-1.3 1.5-2.1 2.8-2.2l10.9-1L21.1 5.5c.5-1.2 1.6-2 2.9-2Z"
        fill={color}
      />
    </svg>
  );
}

export function Sparkle({ className = "", style, color = "#FF9254" }: ShapeProps) {
  return (
    <svg viewBox="0 0 32 32" className={`${base} ${className}`} style={style} aria-hidden="true" focusable="false">
      <path d="M16 0c1.4 8.4 7.6 14.6 16 16-8.4 1.4-14.6 7.6-16 16C14.6 23.6 8.4 17.4 0 16 8.4 14.6 14.6 8.4 16 0Z" fill={color} />
    </svg>
  );
}

export function Sun({ className = "", style }: ShapeProps) {
  return (
    <svg viewBox="0 0 100 100" className={`${base} ${className}`} style={style} aria-hidden="true" focusable="false">
      <g className="origin-center animate-spin-slow" style={{ transformBox: "fill-box" }}>
        {Array.from({ length: 12 }).map((_, i) => (
          <rect
            key={i}
            x="47"
            y="2"
            width="6"
            height="15"
            rx="3"
            fill="#FFB800"
            transform={`rotate(${i * 30} 50 50)`}
          />
        ))}
      </g>
      <circle cx="50" cy="50" r="27" fill="#FFD43B" />
      <circle cx="41" cy="46" r="3" fill="#23334D" />
      <circle cx="59" cy="46" r="3" fill="#23334D" />
      <circle cx="36" cy="56" r="4" fill="#FF9254" opacity=".45" />
      <circle cx="64" cy="56" r="4" fill="#FF9254" opacity=".45" />
      <path d="M42 56c2 4.5 14 4.5 16 0" stroke="#23334D" strokeWidth="3" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function Rainbow({ className = "", style }: ShapeProps) {
  return (
    <svg viewBox="0 0 120 64" className={`${base} ${className}`} style={style} aria-hidden="true" focusable="false">
      <g fill="none" strokeLinecap="round" strokeWidth="9">
        <path d="M8 60a52 52 0 0 1 104 0" stroke="#FF9254" />
        <path d="M20 60a40 40 0 0 1 80 0" stroke="#FFD43B" />
        <path d="M32 60a28 28 0 0 1 56 0" stroke="#65C9A4" />
        <path d="M44 60a16 16 0 0 1 32 0" stroke="#4386EF" />
      </g>
    </svg>
  );
}

export function Balloon({ className = "", style, color = "#FF9254" }: ShapeProps) {
  return (
    <svg viewBox="0 0 40 80" className={`${base} ${className}`} style={style} aria-hidden="true" focusable="false">
      <path d="M20 46c-3 8 4 12 0 20s3 10 1 14" stroke="#23334D" strokeOpacity=".35" strokeWidth="1.5" fill="none" />
      <ellipse cx="20" cy="22" rx="17" ry="21" fill={color} />
      <path d="M17 42h6l-3 5Z" fill={color} />
      <ellipse cx="13" cy="14" rx="4" ry="6" fill="#fff" opacity=".45" transform="rotate(-20 13 14)" />
    </svg>
  );
}

export function Squiggle({ className = "", style, color = "#4386EF" }: ShapeProps) {
  return (
    <svg viewBox="0 0 120 20" className={`${base} ${className}`} style={style} aria-hidden="true" focusable="false">
      <path
        d="M3 10c8-8 16-8 24 0s16 8 24 0 16-8 24 0 16 8 24 0 13-7 18-3"
        stroke={color}
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

export function Dots({ className = "", style, color = "#65C9A4" }: ShapeProps) {
  return (
    <svg viewBox="0 0 60 36" className={`${base} ${className}`} style={style} aria-hidden="true" focusable="false">
      {[0, 1, 2].map((r) =>
        [0, 1, 2, 3, 4].map((c) => <circle key={`${r}-${c}`} cx={6 + c * 12} cy={6 + r * 12} r="3.2" fill={color} />),
      )}
    </svg>
  );
}

export function Blob({ className = "", style, color = "#DDF4EB" }: ShapeProps) {
  return (
    <svg viewBox="0 0 200 200" className={`${base} ${className}`} style={style} aria-hidden="true" focusable="false">
      <path
        d="M44.7 -60.3C57 -51.7 65.2 -36.9 70.6 -20.6 76 -4.4 78.6 13.4 72.3 27.4 66 41.4 50.8 51.6 34.8 59.5 18.8 67.4 2 73 -15.6 71.5 -33.2 70 -51.6 61.4 -63.4 47.1 -75.2 32.8 -80.4 12.8 -77.2 -5.4 -74 -23.6 -62.4 -40 -47.7 -48.5 -33 -57 -16.5 -57.6 0.4 -58.1 17.3 -58.7 32.4 -68.9 44.7 -60.3Z"
        transform="translate(100 100)"
        fill={color}
      />
    </svg>
  );
}

export function Heart({ className = "", style, color = "#FF9254" }: ShapeProps) {
  return (
    <svg viewBox="0 0 32 30" className={`${base} ${className}`} style={style} aria-hidden="true" focusable="false">
      <path d="M16 29S1 20 1 9.5C1 4.8 4.6 1 9 1c3 0 5.6 1.7 7 4.2C17.4 2.7 20 1 23 1c4.4 0 8 3.8 8 8.5C31 20 16 29 16 29Z" fill={color} />
    </svg>
  );
}
