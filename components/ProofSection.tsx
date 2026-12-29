"use client";

import React from "react";
import { MapPin } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { SectionHeader } from "@/components/SectionHeader";
import { CountUp } from "@/components/CountUp";
import { Picture } from "@/components/Picture";

export function ProofSection() {
  const { t } = useLanguage();
  const { founderName, text, results, active } = t.proof;
  const [textStart, textEnd] = text.split(founderName);

  return (
    <section id="proof" className="section-surface section-surface--pearl py-20 md:py-28 text-stone-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t.nav.proof}
          title={t.proof.title}
          subtitle={
            textEnd === undefined ? text : (
              <>
                {textStart}
                <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-gold/25 text-stone-900 font-bold border border-gold/50 shadow-xs">
                  {founderName}
                </span>
                {textEnd}
              </>
            )
          }
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div data-scroll-reveal data-scroll-direction="left" className="lg:col-span-5">
            <div className="sand-card overflow-hidden p-2">
              <div className="rounded-[18px] overflow-hidden">
                <Picture
                  src="/images/founder-evidence"
                  widths={[480, 986]}
                  width={986}
                  height={987}
                  sizes="(min-width: 1024px) 38vw, 92vw"
                  alt={founderName}
                  className="h-auto max-h-[560px] w-full object-cover"
                />
              </div>
            </div>
          </div>

          <div data-scroll-reveal data-scroll-direction="right" className="lg:col-span-7 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {results.map(({ result, detail }) => (
                <div key={result} className="sand-card-inset p-5 text-center">
                  <p className="font-serif text-4xl font-normal text-gold-ink tracking-tight"><CountUp value={result} /></p>
                  <p className="mt-1 text-sm text-stone-600">{detail}</p>
                </div>
              ))}
            </div>

            <div className="sand-card p-8">
              <h3 className="font-serif text-2xl sm:text-3xl font-normal text-stone-900 leading-snug">{active.title}</h3>
              <ul className="mt-4 divide-y divide-stone-200/80">
                {active.places.map(({ place, status }) => (
                  <li key={place} className="flex items-start gap-3 py-3.5 last:pb-0">
                    <MapPin aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-gold-ink" />
                    <div>
                      <h4 className="text-base font-semibold text-stone-900">{place}</h4>
                      <p className="text-sm text-stone-600">{status}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
