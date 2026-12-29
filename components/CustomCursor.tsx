"use client";

import React, { useEffect, useRef } from "react";

const INTERACTIVE = "a, button, input, select, textarea, .sand-card, .sand-card-dark, .sand-card-inset";

export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot || !window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;

    let x = 0, y = 0, ringX = 0, ringY = 0, frame = 0, visible = false;

    const draw = () => {
      ringX += (x - ringX) * 0.28;
      ringY += (y - ringY) * 0.28;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      // Rests completely once the ring has caught up with the pointer.
      frame = Math.abs(x - ringX) + Math.abs(y - ringY) > 0.2 ? requestAnimationFrame(draw) : 0;
    };

    const onMove = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      if (!visible) {
        visible = true;
        ringX = x;
        ringY = y;
        ring.dataset.visible = dot.dataset.visible = "";
      }
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const onOver = (event: PointerEvent) => {
      ring.toggleAttribute("data-active", (event.target as Element).closest?.(INTERACTIVE) !== null);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <div ref={ringRef} aria-hidden="true" className="cursor-layer z-[9999]"><span className="cursor-ring" /></div>
      <div ref={dotRef} aria-hidden="true" className="cursor-layer z-[10000]"><span className="cursor-dot" /></div>
    </>
  );
}
