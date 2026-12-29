"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    __motionReady?: boolean;
  }
}

/**
 * Starts the reveal of every [data-scroll-reveal] element once, as it enters the screen.
 * The motion itself is CSS (see "Motion system" in site.css), so it runs off the main thread.
 *
 *   data-scroll-reveal                     fade and rise
 *   data-scroll-stagger                    reveal the children one after another instead
 *   data-scroll-direction="left | right"   enter from the side
 */
export function ScrollReveal() {
  useEffect(() => {
    window.__motionReady = true;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.revealed = "";
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    document.querySelectorAll("[data-scroll-reveal]:not([data-revealed])").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return null;
}
