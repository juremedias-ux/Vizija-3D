"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

/** Hero "product shot": grows from 0.88 to 1 and tilts upright as the page scrolls. */
export function HeroStage({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.86, 1]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [14, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [40, 0]);

  if (reduce) return <div ref={ref}>{children}</div>;
  return (
    <div ref={ref} style={{ perspective: 1400 }}>
      <motion.div style={{ scale, rotateX, y }} className="origin-top will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}
