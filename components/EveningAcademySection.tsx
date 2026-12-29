"use client";

import React, { useState } from "react";
import { Check } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { SectionHeader } from "@/components/SectionHeader";
import { MobileCarousel } from "@/components/MobileCarousel";

export function EveningAcademySection() {
  const { t, isRTL } = useLanguage();
  const [selectedTrack, setSelectedTrack] = useState<number | null>(null);

  return (
    <section id="evening-academy" className="section-surface section-surface--warm py-20 md:py-28 text-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t.common.afterHoursEngine}
          title={t.sehwanCampus.eveningAcademy.title}
          subtitle={t.sehwanCampus.eveningAcademy.opening}
        />

          <MobileCarousel
            data-scroll-reveal
            data-scroll-stagger
            tabIndex={0}
            aria-label={t.sehwanCampus.eveningAcademy.title}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto"
          >
            {t.sehwanCampus.eveningAcademy.tracks.map((track, idx) => (
              <button
                type="button"
                aria-pressed={selectedTrack === idx}
                key={idx}
                onClick={() => setSelectedTrack(selectedTrack === idx ? null : idx)}
                className={`sand-card w-full text-start p-6 cursor-pointer ${
                  selectedTrack === idx ? "border-gold shadow-sm " : ""
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3 className="font-serif text-xl font-normal text-stone-900">{track.name}</h3>
                  <span className="text-xs font-medium px-2.5 py-0.5 shrink-0 whitespace-nowrap rounded-full bg-white border border-stone-200 text-stone-700">
                    {track.duration}
                  </span>
                </div>
                <p className="text-sm text-stone-600 leading-relaxed mb-3 font-normal">
                  {/* Arrow characters are not mirrored by the browser in right-to-left text */}
                  {isRTL ? track.outcome.replaceAll("→", "←") : track.outcome}
                </p>
                <div className="text-[11px] text-gold-ink font-semibold pt-2 border-t border-stone-200 flex items-center justify-between">
                  <span>{t.common.alignedWithLabel}: {track.alignedWith}</span>
                  {selectedTrack === idx && <Check className="w-3.5 h-3.5 text-gold-ink" />}
                </div>
              </button>
            ))}
          </MobileCarousel>
      </div>
    </section>
  );
}
