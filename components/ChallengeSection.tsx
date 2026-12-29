"use client";

import React from "react";
import { useLanguage } from "@/lib/language-context";
import { SectionHeader } from "@/components/SectionHeader";
import { CountUp } from "@/components/CountUp";

export function ChallengeSection() {
  const { t } = useLanguage();

  return (
    <section id="challenge" className="section-surface section-surface--blue py-20 md:py-28 text-stone-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow={t.nav.challenge} title={t.challenge.title} subtitle={t.challenge.text} />

        {/* Each figure with its source */}
        <div data-scroll-reveal data-scroll-stagger className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {t.challenge.figures.map((item) => (
            <div key={item.figure} className="sand-card p-8 flex flex-col">
              <p className="font-serif text-5xl font-normal text-gold-ink tracking-tight">
                <CountUp value={item.figure} />
              </p>
              <p className="mt-3 mb-6 text-base text-stone-900 leading-relaxed">{item.text}</p>
              <p className="mt-auto pt-4 border-t border-stone-200/80 text-[11px] font-mono text-stone-600">{item.source}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
