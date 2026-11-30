"use client";

import { animate, useInView } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { useEffect, useRef } from "react";
import { formatInteger } from "@/lib/format";

/**
 * Counts from 0 to `value` when scrolled into view.
 * Server HTML already contains the final value (good for SEO, no-JS and reduced motion).
 */
export function CountUpNumber({
  value,
  prefix = "",
  suffix = "",
  className,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node || !inView || reduce) return;
    const controls = animate(0, value, {
      duration: 1.4,
      ease: [0.2, 0.7, 0.2, 1],
      onUpdate: (latest) => {
        node.textContent = `${prefix}${formatInteger(Math.round(latest))}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, reduce, value, prefix, suffix]);

  return (
    <span ref={ref} className={className}>
      {`${prefix}${formatInteger(value)}${suffix}`}
    </span>
  );
}
