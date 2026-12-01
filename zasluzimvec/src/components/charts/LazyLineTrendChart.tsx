"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type ComponentProps } from "react";
import type { LineTrendChart } from "./LineTrendChart";

function Placeholder({ height }: { height: number }) {
  return (
    <div
      aria-hidden="true"
      className="w-full animate-pulse rounded-2xl bg-surface-alt motion-reduce:animate-none"
      style={{ height }}
    />
  );
}

/** Recharts is downloaded only when the chart approaches the viewport. */
const Chart = dynamic(() => import("./LineTrendChart").then((m) => m.LineTrendChart), {
  ssr: false,
  loading: () => <Placeholder height={280} />,
});

export function LazyLineTrendChart(props: ComponentProps<typeof LineTrendChart>) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const height = props.height ?? 280;

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return <div ref={ref}>{visible ? <Chart {...props} /> : <Placeholder height={height} />}</div>;
}
