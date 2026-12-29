"use client";

import React from "react";
import { ArrowLeftRight, TrendingUp } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { SectionHeader } from "@/components/SectionHeader";
import { CountUp } from "@/components/CountUp";
import { MobileCarousel } from "@/components/MobileCarousel";

export function ProblemStrip() {
  const { t } = useLanguage();
  return (
    <section id="problem-strip" className="section-surface section-surface--blue py-20 md:py-28 text-stone-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t.common.evidenceBehindNeed}
          title={<>{t.common.problemStripTitle}<span className="block text-balance font-light">{t.common.problemStripHighlight}</span></>}
        />

        {/* Labour-force figures, each with its source */}
        <div data-scroll-reveal data-scroll-stagger className="grid grid-cols-1 min-[360px]:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mb-6">
          {t.problemStrip.stats.map((stat) => (
            <div key={stat.label} className="sand-card p-6 flex flex-col">
              <p className="font-serif text-3xl font-normal text-gold-ink tracking-tight tabular-nums">
                <CountUp value={stat.number} />
              </p>
              <h3 className="mt-3 text-sm font-semibold text-stone-900">{stat.label}</h3>
              <p className="mt-1 mb-4 text-sm text-stone-600 leading-relaxed">{stat.subtext}</p>
              <p className="mt-auto pt-3 border-t border-stone-200/80 text-[11px] font-mono text-stone-600">{stat.source}</p>
            </div>
          ))}
        </div>

        {/* 3 Sand Cards Bento Grid */}
        <MobileCarousel
          data-scroll-reveal
          data-scroll-stagger
          tabIndex={0}
          aria-label={t.common.evidenceBehindNeed}
          className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-12"
        >
          {/* Card 1 */}
          <div
            className="problem-unemployment-card md:col-span-5 sand-card p-8 sm:p-10 flex flex-col justify-between"
          >
            <div>
              <div className="font-serif text-5xl sm:text-6xl font-normal text-gold-ink tracking-tight">
                <CountUp value="32.8%" className="whitespace-nowrap" />
              </div>
              <h3 className="font-serif text-2xl font-normal text-stone-900 mt-4">
                {t.common.youthUnemploymentTitle}
              </h3>
              <p className="text-sm text-stone-600 mt-2 leading-relaxed font-normal">
                {t.common.youthUnemploymentDesc}
              </p>
            </div>
            <div className="problem-unemployment-source mt-8 pt-4 border-t border-stone-200/80 text-[11px] font-mono text-stone-600">
              {t.common.youthUnemploymentSource}
            </div>
          </div>

          {/* Card 2 */}
          <div
            className="problem-proof-card md:col-span-7 sand-card p-8 sm:p-10 flex flex-col gap-8"
          >
            <div className="problem-proof-copy">
              <h3 className="font-serif text-2xl sm:text-3xl font-normal text-stone-900">
                {t.common.instantProofTitle}
              </h3>
              <p className="text-sm text-stone-600 mt-2">
                {t.common.instantProofDesc}
              </p>
            </div>

            <div className="problem-proof-metrics sand-card-inset w-full py-6 px-8 flex items-center justify-center gap-8">
              <div className="problem-proof-metric proof-metric-label min-w-16 px-2.5 whitespace-nowrap h-16 rounded-2xl bg-earth-deep text-white flex items-center justify-center font-bold text-sm shadow-md max-sm:!px-0.5 max-sm:!text-[9px] max-sm:!leading-[1.35] max-sm:!whitespace-nowrap">
                {t.common.aiLab}
              </div>
              <ArrowLeftRight className="w-7 h-7 text-gold-ink" />
              <div className="problem-proof-metric proof-metric-label min-w-16 px-2.5 whitespace-nowrap h-16 rounded-2xl bg-cta text-cta-ink flex items-center justify-center text-center font-bold text-sm shadow-md max-sm:!px-0.5 max-sm:!text-[9px] max-sm:!leading-[1.35] max-sm:!whitespace-nowrap">
                {t.common.marketLabel}
              </div>
            </div>

            <div className="text-sm text-stone-600">
              {t.common.instantProofSub}
            </div>
          </div>

          {/* Card 3: Wide Card */}
          <div
            className="problem-market-card md:col-span-12 sand-card p-8 sm:p-12"
          >
            <div className="problem-market-layout grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-3">
                <h3 className="font-serif text-2xl sm:text-3xl font-normal text-stone-900 tracking-tight">
                  {t.common.noMarketObsolescenceTitle}
                </h3>
                <p className="text-sm text-stone-600 leading-relaxed font-normal">
                  {t.common.noMarketObsolescenceDesc}
                </p>
                <div className="pt-2 flex items-center gap-2 text-xs font-semibold text-gold-ink">
                  <TrendingUp className="w-4 h-4" />
                  <span>{t.common.compoundingAdvantage}</span>
                </div>
              </div>

              <div className="problem-market-chart sand-card-inset lg:col-span-7 p-6">
                <div className="problem-market-chart-heading flex items-center justify-between pb-3 border-b border-stone-200 text-xs">
                  <div>
                    <span className="text-[10px] text-stone-600 font-semibold uppercase">{t.common.builderPathLabel}</span>
                    <div className="font-serif text-2xl font-normal text-stone-900 mt-0.5">{t.common.builderPathTitle}</div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-white border border-stone-200 text-stone-700 text-[11px] font-semibold">
                    {t.common.builderPathBadge}
                  </span>
                </div>

                <div className="problem-market-chart-plot h-32 sm:h-36 w-full mt-4 flex items-end">
                  <svg viewBox="0 0 500 130" className="w-full h-full overflow-visible">
                    <defs>
                      <linearGradient id="warmGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#ecb046" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#ecb046" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M 0 115 Q 120 105 200 80 T 360 40 T 500 10 L 500 130 L 0 130 Z"
                      fill="url(#warmGrad)"
                    />
                    <path
                      d="M 0 115 Q 120 105 200 80 T 360 40 T 500 10"
                      fill="none"
                      stroke="#bb8726"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <circle cx="500" cy="10" r="4.5" fill="#bb8726" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
          </MobileCarousel>

        <p data-scroll-reveal className="max-w-3xl mx-auto text-center font-serif text-xl sm:text-2xl font-normal text-stone-900 leading-relaxed">
          {t.problemStrip.conclusion}
        </p>
      </div>
    </section>
  );
}
