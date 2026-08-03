"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

type RevealVariant = "up" | "fade" | "left" | "right" | "scale";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  y?: number;
  /** Direction the element travels from. Defaults to "up". */
  variant?: RevealVariant;
  className?: string;
} & Omit<HTMLMotionProps<"div">, "children">;

const OFFSETS: Record<RevealVariant, { x?: number; y?: number; scale?: number }> = {
  up: { y: 24 },
  fade: {},
  left: { x: -28 },
  right: { x: 28 },
  scale: { scale: 0.96 },
};

export function Reveal({
  children,
  delay = 0,
  y,
  variant = "up",
  className,
  ...rest
}: RevealProps) {
  const reduce = useReducedMotion();
  const offset = { ...OFFSETS[variant], ...(y !== undefined ? { y } : {}) };

  // Respect prefers-reduced-motion: fade only, no travel.
  const from = reduce ? { opacity: 0 } : { opacity: 0, ...offset };
  const to = reduce
    ? { opacity: 1 }
    : { opacity: 1, x: 0, y: 0, scale: 1 };

  return (
    <motion.div
      className={className}
      initial={from}
      whileInView={to}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: reduce ? 0.3 : 0.65,
        delay: reduce ? 0 : delay,
        ease: [0.21, 0.5, 0.32, 1],
      }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/**
 * Staggers direct children into view. Pair with <RevealItem> for lists and
 * grids where each row should arrive just after the one before it.
 */
export function RevealGroup({
  children,
  className,
  stagger = 0.08,
  delay = 0,
  ...rest
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
} & Omit<HTMLMotionProps<"div">, "children">) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      variants={{
        hidden: {},
        show: {
          transition: {
            staggerChildren: reduce ? 0 : stagger,
            delayChildren: reduce ? 0 : delay,
          },
        },
      }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({
  children,
  className,
  y = 20,
  ...rest
}: {
  children: ReactNode;
  className?: string;
  y?: number;
} & Omit<HTMLMotionProps<"div">, "children">) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      variants={{
        hidden: reduce ? { opacity: 0 } : { opacity: 0, y },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: reduce ? 0.3 : 0.55, ease: [0.21, 0.5, 0.32, 1] },
        },
      }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
