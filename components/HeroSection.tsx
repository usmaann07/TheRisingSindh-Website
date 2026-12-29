"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { engineAnchors, HERO_VIDEO, HERO_VIDEO_POSTER } from "@/lib/site";
import { CountUp } from "@/components/CountUp";
import { HeroVideo } from "@/components/HeroVideo";
import { Horizon } from "@/components/Horizon";

export function HeroSection() {
  const { t } = useLanguage();
  const results = [
    { value: t.problemStrip.stats[0].number, label: t.common.degreeUnemployment, sub: t.common.degreeUnemploymentSub },
    { value: t.theProof.stats[0].number, label: t.common.siliconValleyRank, sub: t.common.siliconValleyRankSub },
    { value: t.theProof.stats[1].number, label: t.common.countriesServed, sub: t.common.countriesServedSub }
  ];

  return (
    <div className="hero-scene ambient relative overflow-hidden text-white">
      <Horizon />
      <section id="home" className="relative flex min-h-[min(92vh,60rem)] items-center pt-32 pb-20 sm:pt-40 sm:pb-28">
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
            <div className="min-w-0">
              <p className="hero-entrance flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-widest text-gold">
                <span aria-hidden="true" className="h-px w-6 bg-current" />
                {t.hero.badge}
              </p>

              <h1 className="mt-6 font-serif text-5xl font-normal leading-[1.02] tracking-tight text-white sm:text-7xl lg:text-[clamp(4.25rem,6.2vw,6.75rem)]">
                <span className="hero-entrance hero-line block [--d:90ms]">{t.hero.title}</span>
                <span className="hero-entrance hero-line block text-gold-soft [--d:190ms]">{t.hero.highlight}</span>
              </h1>

              <p className="hero-entrance mt-7 max-w-xl text-lg leading-relaxed text-stone-200 [--d:300ms]">
                {t.hero.subtitle}
              </p>

              <div className="hero-entrance mt-9 flex flex-wrap items-center gap-3 [--d:380ms]">
                <Link href="/be-our-partner/" className="btn-amber-arrow btn-lg">
                  <span className="btn-text">{t.nav.partner}</span>
                  <span className="btn-arrow-box"><ArrowUpRight className="h-5 w-5" /></span>
                </Link>
                <a href="#four-engines" className="btn-ghost">{t.hero.ctaSecondary}</a>
              </div>

              <p className="hero-entrance mt-9 text-sm text-stone-300 [--d:460ms]">{t.meta.positioning}</p>
            </div>

            <div className="hero-entrance relative flex min-w-0 justify-center [--d:260ms] lg:justify-end">
              {HERO_VIDEO ? (
                <HeroVideo src={HERO_VIDEO} poster={HERO_VIDEO_POSTER} />
              ) : (
                <nav aria-label={t.hero.panelTitle} className="hero-panel w-full max-w-[34rem] p-5 sm:p-8">
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-widest text-gold">{t.hero.panelTitle}</p>
                  <ul className="divide-y divide-white/10">
                    {t.fourEngines.engines.map((engine, index) => (
                      <li key={engine.id}>
                        <a href={engineAnchors[engine.id]} className="hero-panel-link group flex items-center gap-4 py-4 sm:gap-5 sm:py-5">
                          <span className="font-serif text-2xl font-light text-gold/80">0{index + 1}</span>
                          <span className="min-w-0 flex-1">
                            <span className="block font-serif text-xl text-white">{engine.title}</span>
                            <span className="mt-0.5 block text-sm text-stone-300">{engine.role}</span>
                          </span>
                          <ArrowUpRight className="h-5 w-5 shrink-0 text-stone-300 group-hover:text-gold" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="hero-results relative pt-10 text-white md:pt-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <h2 data-scroll-reveal className="font-serif text-3xl font-normal leading-snug tracking-tight lg:col-span-4">
              {t.common.resultsSpeak}
            </h2>
            <div data-scroll-reveal data-scroll-stagger className="result-grid grid grid-cols-1 sm:grid-cols-3 lg:col-span-8">
              {results.map((result) => (
                <div key={result.label} className="result-item">
                  <p className="font-serif text-4xl font-normal tracking-tight text-gold-soft"><CountUp value={result.value} /></p>
                  <p className="mt-2 text-[11px] font-semibold uppercase tracking-wider text-white">{result.label}</p>
                  <p className="mt-1 text-sm text-stone-300">{result.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
