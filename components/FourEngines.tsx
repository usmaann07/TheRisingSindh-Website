"use client";

import React from "react";
import { useLanguage } from "@/lib/language-context";
import { engineAnchors } from "@/lib/site";
import { SectionHeader } from "@/components/SectionHeader";
import { MobileCarousel } from "@/components/MobileCarousel";

export function FourEngines() {
  const { t } = useLanguage();

  return (
    <section id="four-engines" className="section-surface section-surface--innovation ambient relative text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader tone="dark" align="start" eyebrow={t.fourEngines.badge} title={t.fourEngines.title} subtitle={t.fourEngines.subtitle} />

        {/* 4 Step Numbered Cards */}
        <MobileCarousel
          data-scroll-reveal
          data-scroll-stagger
          tabIndex={0}
          aria-label={t.fourEngines.badge}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-6"
        >
          {t.fourEngines.engines.map((engine, idx) => (
            <a
              key={engine.id}
              href={engineAnchors[engine.id]}
              className="sand-card-dark p-7 flex flex-col justify-between group"
            >
              <div>
                <div className="font-serif text-4xl sm:text-5xl font-light text-gold/70 group-hover:text-gold transition-colors mb-4">
                  0{idx + 1}
                </div>
                <div className="mb-1.5 text-sm text-gold-soft">
                  {engine.role}
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-normal text-white mb-2.5">
                  {engine.title}
                </h3>
                <p className="text-sm text-stone-300 leading-relaxed font-normal">
                  {engine.description}
                </p>
              </div>
            </a>
          ))}
        </MobileCarousel>
      </div>
    </section>
  );
}
