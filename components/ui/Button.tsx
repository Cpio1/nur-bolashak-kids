"use client";

import { m, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

type Variant = "sun" | "sky" | "wa" | "outline" | "white";
type Size = "md" | "lg";

const variants: Record<Variant, string> = {
  sun: "bg-sun text-ink shadow-[0_6px_0_#E8B400] hover:bg-[#FFDB5C] active:shadow-[0_2px_0_#E8B400]",
  sky: "bg-sky-deep text-white shadow-[0_6px_0_#1B4FAE] hover:bg-[#2c6fe0] active:shadow-[0_2px_0_#1B4FAE]",
  wa: "bg-wa text-white shadow-[0_6px_0_#16854A] hover:bg-[#22bd63] active:shadow-[0_2px_0_#16854A]",
  outline:
    "bg-white text-ink ring-2 ring-inset ring-sky/35 shadow-[0_6px_0_#DBE8FD] hover:ring-sky active:shadow-[0_2px_0_#DBE8FD]",
  white: "bg-white text-ink shadow-[0_6px_0_rgba(35,51,77,.15)] hover:bg-cloud active:shadow-[0_2px_0_rgba(35,51,77,.15)]",
};

const sizes: Record<Size, string> = {
  md: "min-h-11 px-5 text-[15px] gap-2",
  lg: "min-h-12 px-6 text-base gap-2.5",
};

interface ButtonProps extends Omit<HTMLMotionProps<"a">, "children"> {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  children: ReactNode;
  external?: boolean;
}

export function Button({ variant = "sun", size = "md", icon, children, className = "", external, ...rest }: ButtonProps) {
  return (
    <m.a
      whileHover={{ y: -2 }}
      whileTap={{ y: 3, scale: 0.98 }}
      transition={{ type: "spring", stiffness: 500, damping: 22 }}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`inline-flex select-none items-center justify-center rounded-full font-extrabold leading-tight transition-[background-color,box-shadow] duration-150 focus-visible:outline-offset-4 ${variants[variant]} ${sizes[size]} ${className}`}
      {...rest}
    >
      {icon && <span className="inline-flex shrink-0" aria-hidden="true">{icon}</span>}
      <span>{children}</span>
    </m.a>
  );
}
