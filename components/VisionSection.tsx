"use client";

import React from "react";
import { useLanguage } from "@/lib/language-context";
import { SectionHeader } from "@/components/SectionHeader";
import { AjrakSeal } from "@/components/AjrakPattern";

export function VisionSection() {
  const { t } = useLanguage();
  const eras = [
    { ...t.vision.past, dark: false },
    { ...t.vision.future, dark: true }
  ];

  return (
    <section id="vision" className="section-surface section-surface--warm py-20 md:py-28 text-stone-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow={t.nav.vision} title={t.vision.title} subtitle={t.vision.text} />

        {/* Then and now share one set of rows, so each pair can be compared across */}
        <div data-scroll-reveal data-scroll-stagger className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2 md:gap-y-0">
          {eras.map(({ title, rows, dark }) => (
            <article key={title} className={`${dark ? "sand-card-dark" : "sand-card"} p-8 sm:p-10 md:row-span-4 md:grid md:grid-rows-subgrid`}>
              <div className="flex items-center gap-3 pb-6">
                {!dark && <span className="shrink-0"><AjrakSeal size={32} /></span>}
                <h3 className={`font-serif text-2xl font-normal leading-snug ${dark ? "text-white" : "text-stone-900"}`}>{title}</h3>
              </div>
              {rows.map(({ label, text }) => (
                <div key={label} className={`border-t py-4 ${dark ? "border-white/10" : "border-stone-200/80"}`}>
                  <h4 className={`text-[11px] font-semibold uppercase tracking-wider ${dark ? "text-gold" : "text-gold-ink"}`}>{label}</h4>
                  <p className={`mt-1 text-base leading-relaxed ${dark ? "text-stone-200" : "text-stone-700"}`}>{text}</p>
                </div>
              ))}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
