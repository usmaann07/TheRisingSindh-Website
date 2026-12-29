"use client";

import React, { useEffect, useImperativeHandle, useRef, useState } from "react";
import { Play } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { Picture } from "@/components/Picture";

export interface HeroVideoHandle {
  /** Plays the film from the start, with sound */
  play: () => void;
}

const sweep = "M-62 235 C -88 5 5 -76 290 -52 C 28 -58 -70 28 -62 235 Z";

// Two sweeps of golden light around opposite corners. Drawn on the picture's own 16:9 grid,
// so they keep their place at every size.
function GoldenLight() {
  const corner = (
    <>
      <circle cx="4" cy="4" r="120" fill="url(#film-glow)" />
      <path d={sweep} fill="url(#film-sweep)" />
    </>
  );

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 900 506.25"
      fill="none"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible", pointerEvents: "none" }}
    >
      <defs>
        <linearGradient id="film-sweep" x1="-62" y1="235" x2="290" y2="-52" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#e0a045" stopOpacity="0" />
          <stop offset="0.2" stopColor="#e5a84c" stopOpacity="0.75" />
          <stop offset="0.42" stopColor="#ffd98a" />
          <stop offset="0.5" stopColor="#fff6d8" />
          <stop offset="0.6" stopColor="#ffd98a" />
          <stop offset="0.82" stopColor="#e5a84c" stopOpacity="0.65" />
          <stop offset="1" stopColor="#e0a045" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="film-glow">
          <stop offset="0" stopColor="#ffd27a" stopOpacity="0.62" />
          <stop offset="0.35" stopColor="#f5b851" stopOpacity="0.24" />
          <stop offset="1" stopColor="#ecb046" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g>{corner}</g>
      <g transform="rotate(180 450 253.125)">{corner}</g>
    </svg>
  );
}

/**
 * The intro film. Plays by itself without sound once the page has loaded, and rests while it
 * is scrolled out of view. Visitors who ask for less motion or less data get a play button.
 */
export function HeroVideo({ src, poster, ref }: { src: string; poster: string; ref?: React.Ref<HeroVideoHandle> }) {
  const { t } = useLanguage();
  const videoRef = useRef<HTMLVideoElement>(null);
  // waiting: poster only · manual: poster with play button · playing: the player itself
  const [state, setState] = useState<"waiting" | "manual" | "playing">("waiting");

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const wantsStill = window.matchMedia("(prefers-reduced-motion: reduce)").matches || connection?.saveData === true;
    let restedByScroll = true;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && restedByScroll) {
          restedByScroll = false;
          // Pausing again before playback begins also rejects; that is not a refusal by the browser.
          video.play().catch((error: DOMException) => {
            if (error.name === "NotAllowedError") setState("manual");
          });
        } else if (!entry.isIntersecting && !video.paused && video.muted) {
          // Someone listening with the sound on can keep listening while they read.
          restedByScroll = true;
          video.pause();
        }
      },
      { threshold: 0.25 }
    );

    const start = () => {
      if (wantsStill) {
        setState("manual");
        return;
      }
      video.muted = true;
      observer.observe(video);
    };

    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });

    return () => {
      window.removeEventListener("load", start);
      observer.disconnect();
    };
  }, []);

  const play = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = false;
    video.currentTime = 0;
    setState("playing");
    video.focus({ preventScroll: true });
    video.scrollIntoView({ block: "center" });
    // If the browser refuses, the visitor still has the player's own controls.
    void video.play().catch(() => {});
  };
  useImperativeHandle(ref, () => ({ play }));

  return (
    <div className="hero-video w-full max-w-[37rem]">
      <div dir="ltr" className="hero-video-screen">
        <video
          ref={videoRef}
          src={src}
          width={1920}
          height={1080}
          controls={state === "playing"}
          tabIndex={state === "playing" ? 0 : -1}
          muted
          loop
          playsInline
          preload="none"
          aria-label={t.meta.title}
          onPlaying={() => setState("playing")}
          className="absolute inset-0 h-full w-full object-contain"
        />
        {state !== "playing" && (
          <button type="button" onClick={play} aria-label={t.hero.watchFilm} className="hero-video-cover">
            <Picture
              src={poster}
              widths={[640, 1280]}
              width={1280}
              height={720}
              sizes="(min-width: 1024px) 37rem, 92vw"
              alt=""
              priority
              className="h-full w-full object-cover"
            />
            {state === "manual" && (
              <span aria-hidden="true" className="hero-video-play">
                <Play className="h-[30%] w-[30%] translate-x-[8%] fill-current" strokeWidth={1.5} />
              </span>
            )}
          </button>
        )}
      </div>
      <GoldenLight />
    </div>
  );
}
