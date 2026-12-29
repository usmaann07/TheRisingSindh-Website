"use client";

import React from "react";
import Link from "next/link";
import { Users, Plane, FileCheck, ArrowUpRight, Globe, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { SectionHeader } from "@/components/SectionHeader";
import { MobileCarousel } from "@/components/MobileCarousel";

export function GlobalBridgeSection() {
  const { t } = useLanguage();

  const getLaneIcon = (idx: number) => {
    switch (idx) {
      case 0:
        return <Users className="w-5 h-5 text-gold-ink" />;
      case 1:
        return <Plane className="w-5 h-5 text-gold-ink" />;
      case 2:
        return <FileCheck className="w-5 h-5 text-gold-ink" />;
      default:
        return <Users className="w-5 h-5 text-gold-ink" />;
    }
  };

  return (
    <section id="global-bridge" className="section-surface section-surface--blue py-20 md:py-28 text-stone-900 overflow-hidden relative">
      <span id="international-trips" aria-hidden="true" className="absolute top-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow={t.globalBridge.badge} title={t.globalBridge.title} subtitle={t.globalBridge.subtitle} />

        {/* 3 Global Lanes */}
        <MobileCarousel
          data-scroll-reveal
          data-scroll-stagger
          tabIndex={0}
          aria-label={t.globalBridge.badge}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16"
        >
          {t.globalBridge.lanes.map((lane, idx) => (
            <div
              key={idx}
              className="sand-card p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-serif text-2xl font-light text-stone-600">
                    {t.common.lanePrefix} {lane.laneNumber}
                  </span>
                  <div className="p-2.5 rounded-xl bg-gold/15 border border-gold/20">
                    {getLaneIcon(idx)}
                  </div>
                </div>

                <h3 className="font-serif text-xl font-normal text-stone-900 mb-1.5">
                  {lane.title}
                </h3>
                <div className="text-xs font-semibold text-gold-ink mb-3">
                  {lane.highlight}
                </div>
                <p className="text-sm text-stone-600 leading-relaxed font-normal">
                  {lane.description}
                </p>
              </div>

              <Link href="/be-our-partner/" className="group mt-6 flex items-center justify-between border-t border-stone-200/80 pt-5 text-sm font-semibold text-stone-800 hover:text-gold-ink">
                <span>{t.common.directVentureTrack}</span>
                <ArrowUpRight className="w-4 h-4 text-gold-ink" />
              </Link>
            </div>
          ))}
        </MobileCarousel>

        {/* International study visits */}
        <div data-scroll-reveal className="sand-card p-8 sm:p-10 max-w-4xl mx-auto mb-16 border-s-4 border-s-gold">
          <div className="flex items-center gap-2.5 mb-3">
            <div className="p-2.5 rounded-xl bg-gold/20 border border-gold/30">
              <Globe className="w-6 h-6 text-gold-ink" />
            </div>
            <span className="text-xs font-mono font-semibold text-gold-ink uppercase tracking-wider">
              {t.globalBridge.internationalTripsHighlight.badge}
            </span>
          </div>
          <h3 className="font-serif text-2xl sm:text-3xl font-normal text-stone-900 tracking-tight mb-2">
            {t.globalBridge.internationalTripsHighlight.title}
          </h3>
          <p className="font-serif text-base text-gold-ink mb-3">
            {t.globalBridge.internationalTripsHighlight.subtitle}
          </p>
          <p className="text-sm text-stone-600 leading-relaxed font-normal mb-6">
            {t.globalBridge.internationalTripsHighlight.description}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-4 border-t border-stone-200/70">
            {t.globalBridge.internationalTripsHighlight.points.map((pt) => (
              <div key={pt} className="flex items-start gap-2 text-sm text-stone-700">
                <CheckCircle2 className="w-4 h-4 text-gold-ink shrink-0 mt-0.5" />
                <span>{pt}</span>
              </div>
            ))}
          </div>
          <div className="sand-card-inset mt-6 p-4">
            <p className="font-serif text-sm italic text-stone-800">
              “{t.globalBridge.internationalTripsHighlight.valueProposition}”
            </p>
          </div>
        </div>

        {/* Closing Card */}
        <div data-scroll-reveal className="sand-card p-8 sm:p-12 max-w-3xl mx-auto text-center">
          <p className="font-serif text-xl sm:text-2xl font-normal text-stone-900 leading-relaxed">
            “{t.globalBridge.closing}”
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <Link href="/be-our-partner/" className="btn-amber-arrow">
              <span className="btn-text">{t.common.partnerVentureCta}</span>
              <span className="btn-arrow-box">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
