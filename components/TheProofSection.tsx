"use client";

import React from "react";
import { useLanguage } from "@/lib/language-context";
import { SectionHeader } from "@/components/SectionHeader";
import { CountUp } from "@/components/CountUp";
import { Picture } from "@/components/Picture";
import { MobileCarousel } from "@/components/MobileCarousel";

export function TheProofSection() {
  const { t } = useLanguage();
  const { founderName, intro } = t.theProof;
  const [introStart, introEnd] = intro.split(founderName);
  // Isolated so the full stop stays with the Latin name in right-to-left text
  const [investorStart, investorEnd] = t.theProof.investorTitle.split("Poulta Inc.");

  return (
    <section id="the-proof" className="section-surface section-surface--pearl py-20 md:py-28 text-stone-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t.theProof.badge}
          title={t.theProof.title}
          subtitle={
            introEnd === undefined ? intro : (
              <>
                {introStart}
                <span className="inline-flex items-center px-2 py-0.5 me-1 rounded-md bg-gold/25 text-stone-900 font-bold border border-gold/50 shadow-xs">
                  {founderName}
                </span>
                {introEnd}
              </>
            )
          }
        />

        {/* Investor Precedent Strip */}
        <div
          data-scroll-reveal
          className="sand-card p-8 sm:p-12 mb-6 max-w-4xl mx-auto text-center"
        >
          <span className="text-[11px] font-semibold uppercase tracking-wider text-gold-ink">
            {t.common.investorPrecedent}
          </span>
          <h3 className="font-serif text-3xl sm:text-4xl font-normal text-stone-900 mt-3 mb-3">
            “{investorEnd === undefined ? investorStart : <>{investorStart}<bdi dir="ltr">Poulta Inc.</bdi>{investorEnd}</>}”
          </h3>
          <p className="text-sm text-stone-600 max-w-xl mx-auto leading-relaxed">
            {t.theProof.investorDesc}
          </p>
        </div>

        {/* Founder record in numbers */}
        <div data-scroll-reveal data-scroll-stagger className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-16 max-w-4xl mx-auto">
          {t.theProof.stats.map((stat) => (
            <div key={stat.label} className="sand-card-inset p-5 text-center">
              <p className="font-serif text-3xl font-normal text-gold-ink tracking-tight"><CountUp value={stat.number} /></p>
              <div className="mt-1 text-sm text-stone-600">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Founder Story Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div
            data-scroll-reveal
            data-scroll-direction="left"
            className="lg:col-span-5 relative"
          >
            <div className="sand-card overflow-hidden p-2">
              <div className="relative rounded-[18px] overflow-hidden">
                <Picture
                  src="/images/founder-evidence"
                  widths={[480, 986]}
                  width={986}
                  height={987}
                  sizes="(min-width: 1024px) 38vw, 92vw"
                  alt={`${founderName}, ${t.common.nationalStage}`}
                  className="h-auto max-h-[460px] w-full object-cover"
                />
                <div className="absolute bottom-3 left-3 right-3 bg-stone-900/80 backdrop-blur-md px-3.5 py-2 rounded-xl border border-white/10 flex items-center justify-between text-white text-[11px]">
                  <span className="font-medium text-stone-200">{t.common.nationalStage}</span>
                  <span className="text-gold-soft font-semibold">{t.common.verifiedArchive}</span>
                </div>
              </div>
            </div>
          </div>

          <div
            data-scroll-reveal
            data-scroll-direction="right"
            className="lg:col-span-7 space-y-4"
          >
            <div className="sand-card p-8">
              <span className="block mb-2 text-[11px] font-semibold uppercase tracking-wider text-gold-ink">
                {t.common.livingPrecedent}
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-normal text-stone-900 leading-snug">
                {t.theProof.whyItMatters.title}
              </h3>
              <p className="mt-3 text-sm text-stone-600 leading-relaxed">
                {t.theProof.whyItMatters.desc}
              </p>
            </div>

            <MobileCarousel
              tabIndex={0}
              aria-label={t.theProof.title}
              className="space-y-2"
            >
              {t.theProof.milestones.map((m, idx) => (
                <div
                  key={idx}
                  className="sand-card-inset p-3.5 flex items-start gap-3 text-xs"
                >
                  <span className="px-2 py-0.5 rounded bg-gold/15 text-gold-ink font-mono font-bold shrink-0">
                    {m.year}
                  </span>
                  <div>
                    <span className="font-bold text-stone-900">{m.stage}: </span>
                    <span className="text-stone-600">{m.desc}</span>
                  </div>
                </div>
              ))}
            </MobileCarousel>
          </div>
        </div>

      </div>
    </section>
  );
}
