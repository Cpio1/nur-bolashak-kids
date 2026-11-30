"use client";

import { m, type HTMLMotionProps, type Variants } from "framer-motion";
import type { ReactNode } from "react";

/** Мягкое появление при прокрутке. Запускается один раз (once: true), без больших задержек. */
const reveal: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1], delay },
  }),
};

interface RevealProps extends Omit<HTMLMotionProps<"div">, "children"> {
  children: ReactNode;
  delay?: number;
  as?: "div" | "li";
}

export function Reveal({ children, delay = 0, className, as = "div", ...rest }: RevealProps) {
  const Comp = as === "li" ? m.li : m.div;
  return (
    <Comp
      variants={reveal}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15, margin: "0px 0px -40px 0px" }}
      custom={delay}
      className={className}
      {...(rest as object)}
    >
      {children}
    </Comp>
  );
}

/** Контейнер с каскадным появлением дочерних RevealItem */
export function Stagger({ children, className, stagger = 0.07 }: { children: ReactNode; className?: string; stagger?: number }) {
  return (
    <m.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger } } }}
      className={className}
    >
      {children}
    </m.div>
  );
}

const pop: Variants = {
  hidden: { opacity: 0, y: 18, scale: 0.92 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 260, damping: 18 } },
};

export function StaggerItem({ children, className, ...rest }: Omit<HTMLMotionProps<"div">, "children"> & { children: ReactNode }) {
  return (
    <m.div variants={pop} className={className} {...rest}>
      {children}
    </m.div>
  );
}
