"use client";

import React, { useEffect, useRef } from "react";

const DURATION = 1100;

/**
 * Counts up to a figure such as "10.9%" or "760,000+" the first time it is seen.
 * The real figure is in the page from the start. Text such as "1 in 3" is left as it is.
 */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = ref.current;
    const text = element?.firstChild;
    const match = value.match(/^([\d,]+(?:\.\d+)?)([%+]?)$/);
    if (!element || !text || !match) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const target = Number(match[1].replaceAll(",", ""));
    const decimals = match[1].split(".")[1]?.length ?? 0;
    const format = new Intl.NumberFormat("en", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
    let frame = 0;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      let start = 0;
      const tick = (now: number) => {
        start ||= now;
        const progress = Math.min((now - start) / DURATION, 1);
        text.nodeValue = progress < 1 ? format.format(target * (1 - (1 - progress) ** 4)) + match[2] : value;
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      text.nodeValue = value;
    };
  }, [value]);

  // bdi keeps "20+" and "3rd of 30" in order inside Sindhi and Urdu text.
  return <bdi ref={ref} className={`tabular-nums ${className ?? ""}`}>{value}</bdi>;
}
