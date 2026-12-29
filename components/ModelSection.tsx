"use client";

import React from "react";
import { useLanguage } from "@/lib/language-context";
import { SectionHeader } from "@/components/SectionHeader";

export function ModelSection() {
  const { t } = useLanguage();

  return (
    <section id="our-model" className="section-surface section-surface--innovation ambient relative text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader tone="dark" align="start" eyebrow={t.nav.model} title={t.model.title} subtitle={t.model.text} />

        {/* On wide screens both cards share one set of rows, so the same stage sits side by side */}
        <div data-scroll-reveal data-scroll-stagger className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-y-0">
          {t.model.verticals.map((vertical) => (
            <article key={vertical.title} className="sand-card-dark p-8 sm:p-10 lg:row-span-5 lg:grid lg:grid-rows-subgrid">
              <div className="pb-6">
                <h3 className="font-serif text-2xl sm:text-3xl font-normal text-white">{vertical.title}</h3>
                <p className="mt-2.5 text-base text-gold-soft leading-relaxed">{vertical.summary}</p>
              </div>
              {vertical.stages.map(({ stage, text }) => (
                <div key={stage} className="grid gap-1 border-t border-white/10 py-4 sm:grid-cols-[6.5rem_1fr] sm:gap-4">
                  <h4 className="font-serif text-lg font-normal text-gold">{stage}</h4>
                  <p className="text-base text-stone-300 leading-relaxed">{text}</p>
                </div>
              ))}
            </article>
          ))}
        </div>

        <div data-scroll-reveal className="mx-auto mt-12 max-w-3xl text-center">
          <h3 className="font-serif text-2xl sm:text-3xl font-normal text-white">{t.model.link.title}</h3>
          <p className="mt-3 text-base text-stone-300 leading-relaxed">{t.model.link.text}</p>
        </div>
      </div>
    </section>
  );
}
