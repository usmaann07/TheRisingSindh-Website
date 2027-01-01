"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, Play } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { HERO_VIDEO, HERO_VIDEO_POSTER } from "@/lib/site";
import { REGISTRATION_PATH } from "@/lib/registration";
import { HeroVideo, HeroVideoHandle } from "@/components/HeroVideo";

// Two streams join and flow on as one river
function River() {
  return (
    <svg aria-hidden="true" viewBox="0 0 600 120" preserveAspectRatio="none" fill="none" className="h-28 w-full min-w-0">
      <defs>
        <linearGradient id="river-flow" x1="0" y1="0" x2="600" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#79c2d4" stopOpacity="0.35" />
          <stop offset="0.5" stopColor="#79c2d4" />
          <stop offset="1" stopColor="#f6ce7c" />
        </linearGradient>
      </defs>
      <g stroke="url(#river-flow)" strokeLinecap="round">
        <path vectorEffect="non-scaling-stroke" strokeWidth="2" d="M0 28 C 150 28 170 58 320 58 S 480 60 600 60" />
        <path vectorEffect="non-scaling-stroke" strokeWidth="2" d="M0 92 C 150 92 170 62 320 62 S 480 60 600 60" />
        <path vectorEffect="non-scaling-stroke" strokeWidth="5" d="M320 60 C 400 60 480 60.5 600 60" />
      </g>
    </svg>
  );
}

export function HeroSection() {
  const { t } = useLanguage();
  const filmRef = useRef<HeroVideoHandle>(null);
  const { sources, mouth } = t.hero.river;

  return (
    <div className="hero-scene ambient relative overflow-hidden text-white">
      <section id="home" className="relative flex min-h-[min(92vh,60rem)] items-center pt-32 pb-20 sm:pt-40 sm:pb-28">
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
            <div className="min-w-0">
              <Link href={REGISTRATION_PATH} className="hero-entrance press mb-7 inline-flex items-center gap-2.5 rounded-full border border-gold-soft/40 bg-white/5 px-4 py-2 text-sm text-stone-200 hover:border-gold-soft hover:bg-white/10">
                <CalendarDays aria-hidden="true" className="h-4 w-4 shrink-0 text-gold-soft" />
                {t.hero.event}
                <span className="inline-flex items-center gap-1 font-semibold text-gold-soft">
                  {t.nav.register}
                  <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                </span>
              </Link>
              <h1 className="font-serif text-5xl font-normal leading-[1.02] tracking-tight text-white sm:text-7xl lg:text-[clamp(4.25rem,6.2vw,6.75rem)]">
                <span className="hero-entrance hero-line block">{t.hero.title} </span>
                <span className="hero-entrance hero-line block text-gold-soft [--d:100ms]">{t.hero.highlight}</span>
              </h1>

              <p className="hero-entrance mt-7 max-w-xl text-lg leading-relaxed text-stone-200 [--d:210ms]">{t.hero.text}</p>

              <div className="hero-entrance mt-9 flex flex-wrap items-center gap-3 [--d:300ms]">
                <a href="#partners" className="btn-amber-arrow btn-lg">
                  <span className="btn-text">{t.nav.partnerWithUs}</span>
                  <span className="btn-arrow-box"><ArrowUpRight className="h-5 w-5" /></span>
                </a>
                <button type="button" onClick={() => filmRef.current?.play()} className="btn-ghost gap-2.5">
                  <Play aria-hidden="true" className="h-4 w-4 fill-current" />
                  {t.hero.watchFilm}
                </button>
              </div>
            </div>

            <div className="hero-entrance relative flex min-w-0 justify-center [--d:260ms] lg:justify-end">
              <HeroVideo ref={filmRef} src={HERO_VIDEO} poster={HERO_VIDEO_POSTER} />
            </div>
          </div>
        </div>
      </section>

      <div className="hero-river relative pt-10 md:pt-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            data-scroll-reveal
            className="grid grid-cols-[minmax(0,6.5rem)_1fr_minmax(0,7rem)] items-center gap-3 font-serif text-base leading-snug sm:grid-cols-[auto_1fr_auto] sm:gap-6 sm:text-2xl"
          >
            <div className="flex h-28 flex-col justify-between">
              {sources.map((source) => (
                <p key={source} className="flex h-1/2 items-center">{source}</p>
              ))}
            </div>
            <River />
            <p className="text-gold-soft sm:max-w-56 lg:max-w-none">{mouth}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
