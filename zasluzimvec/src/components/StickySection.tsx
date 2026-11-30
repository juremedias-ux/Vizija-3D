"use client";

import { motion, useMotionValue, useScroll, useTransform, type MotionValue } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { useRef, type ReactNode } from "react";
import { cx } from "@/lib/ui";

/**
 * Scroll-driven storytelling block: the section is taller than the viewport,
 * its stage sticks while the user scrolls and scales with progress (text keeps
 * full opacity for contrast; visuals inside reveal via `render`).
 * `render` receives the 0–1 progress for custom reveals.
 * With reduced motion the section is a normal static block and `render`
 * receives a constant progress of 1, i.e. the final visual state.
 */
export function StickySection({
  id,
  children,
  render,
  className,
  stageClassName,
  heightVh = 200,
  labelledBy,
}: {
  id?: string;
  children?: ReactNode;
  render?: (progress: MotionValue<number>) => ReactNode;
  className?: string;
  stageClassName?: string;
  heightVh?: number;
  labelledBy?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = usePrefersReducedMotion();
  const finished = useMotionValue(1);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.85, 1], [0.94, 1, 1, 0.98]);

  if (reduce) {
    return (
      <section id={id} aria-labelledby={labelledBy} className={cx("py-24 md:py-32", className)}>
        <div className={stageClassName}>
          {children}
          {render?.(finished)}
        </div>
      </section>
    );
  }

  return (
    <section
      ref={ref}
      id={id}
      aria-labelledby={labelledBy}
      className={cx("relative", className)}
      style={{ height: `${heightVh}vh` }}
    >
      <div className="sticky top-0 flex h-dvh items-center overflow-hidden pb-4 pt-16">
        <motion.div style={{ scale }} className={cx("w-full will-change-transform", stageClassName)}>
          {children}
          {render?.(scrollYProgress)}
        </motion.div>
      </div>
    </section>
  );
}
