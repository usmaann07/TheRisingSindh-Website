"use client";

import React from "react";
import { ArrowUpRight, Globe, GraduationCap, HandHeart, Handshake, Landmark, Rocket } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { SectionHeader } from "@/components/SectionHeader";
import { MobileCarousel } from "@/components/MobileCarousel";
import { whatsAppUrl } from "@/lib/site";
import { partnerMessages } from "@/lib/whatsapp-messages";

const icons = [GraduationCap, Landmark, HandHeart, Handshake, Globe, Rocket];

export function PartnersSection() {
  const { t } = useLanguage();
  const { bringLabel, deliverLabel, groups, start } = t.partners;

  return (
    <section id="partners" className="section-surface section-surface--ivory py-20 md:py-28 text-stone-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow={t.nav.partners} title={t.partners.title} subtitle={t.partners.text} />

        <MobileCarousel
          data-scroll-reveal
          data-scroll-stagger
          tabIndex={0}
          aria-label={t.nav.partners}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-20"
        >
          {groups.map((group, index) => {
            const Icon = icons[index];
            return (
              <article key={group.id} className="sand-card p-8 flex flex-col">
                <div className="flex items-center gap-3">
                  <span className="shrink-0 rounded-xl border border-gold/20 bg-gold/15 p-2.5">
                    <Icon aria-hidden="true" className="h-5 w-5 text-gold-ink" />
                  </span>
                  <h3 className="text-sm font-semibold text-gold-ink">{group.name}</h3>
                </div>
                <p className="mt-5 font-serif text-2xl font-normal leading-snug text-stone-900 text-balance">{group.title}</p>
                <dl className="mt-5 mb-7 space-y-4 text-sm leading-relaxed">
                  <div>
                    <dt className="font-semibold text-stone-900">{bringLabel}</dt>
                    <dd className="mt-0.5 text-stone-600">{group.bring}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-stone-900">{deliverLabel}</dt>
                    <dd className="mt-0.5 text-stone-600">{group.deliver}</dd>
                  </div>
                </dl>
                <a
                  href={whatsAppUrl(partnerMessages[group.id])}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-amber-arrow mt-auto self-start"
                >
                  <span className="btn-text">{group.button}</span>
                  <span className="btn-arrow-box"><ArrowUpRight className="h-4 w-4" /></span>
                </a>
              </article>
            );
          })}
        </MobileCarousel>

        <h3 data-scroll-reveal className="mb-8 text-center font-serif text-3xl sm:text-4xl font-normal text-stone-900">{start.title}</h3>
        <ol data-scroll-reveal data-scroll-stagger className="mx-auto grid max-w-5xl grid-cols-1 gap-4 md:grid-cols-3 sm:gap-6">
          {start.steps.map((step, index) => (
            <li key={step.title} className="sand-card-inset p-6">
              <h4 className="font-serif text-xl font-normal text-stone-900">
                <span className="text-gold-ink">{index + 1}.</span> {step.title}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
