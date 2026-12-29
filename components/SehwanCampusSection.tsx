"use client";

import React from "react";
import { CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { SectionHeader } from "@/components/SectionHeader";
import { Picture } from "@/components/Picture";

export function SehwanCampusSection() {
  const { t } = useLanguage();

  return (
    <section id="sehwan-campus" className="section-surface section-surface--blue py-20 md:py-28 text-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow={t.sehwanCampus.badge} title={t.sehwanCampus.title} />

        {/* Campus Photo & Details */}
        <div data-scroll-reveal data-scroll-stagger className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          <div className="lg:col-span-5 relative">
            <div className="sand-card overflow-hidden p-2">
              <div className="overflow-hidden rounded-[14px]">
                <Picture
                  src="/images/innovation-hub"
                  widths={[480, 737]}
                  width={737}
                  height={553}
                  sizes="(min-width: 1024px) 38vw, 92vw"
                  alt={t.common.makersInnovationHub}
                  className="parallax-image aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="p-4 flex items-center justify-between text-sm text-stone-600">
                <span className="font-serif text-sm font-normal text-stone-900">{t.common.makersInnovationHub}</span>
                <span className="text-gold-ink font-mono">{t.common.sehwanSharifLabel}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="sand-card p-6">
              <h3 className="font-serif text-xl font-normal text-stone-900 mb-1.5">
                {t.common.whySehwanTitle}
              </h3>
              <p className="text-sm text-stone-600 leading-relaxed font-normal">
                {t.sehwanCampus.whySehwan}
              </p>
            </div>

            <div className="sand-card p-6">
              <h3 className="font-serif text-xl font-normal text-gold-ink mb-1.5">
                {t.common.cityProjectsTitle}
              </h3>
              <p className="text-sm text-stone-600 leading-relaxed font-normal">
                {t.sehwanCampus.cityProjects}
              </p>
            </div>

            {/* Campus Spine */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-600 mb-2 font-mono">
                {t.common.campusSpineTitle}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-stone-700">
                {t.sehwanCampus.campusSpine.map((item, idx) => (
                  <div key={idx} className="sand-card-inset flex items-center gap-2 p-2.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-gold-ink shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Partners Strip */}
        <div className="text-center">
          <h3 data-scroll-reveal className="mb-5 text-[11px] font-semibold uppercase tracking-widest text-stone-600">
            {t.common.partnersTitle}
          </h3>
          <div data-scroll-reveal data-scroll-stagger className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {t.sehwanCampus.partners.map((partner, idx) => (
              <div key={idx} className="sand-card-inset p-4 text-center">
                <div className="font-serif text-base font-normal text-stone-900">{partner.name}</div>
                <div className="text-sm text-stone-600 mt-1 font-normal">{partner.role}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
