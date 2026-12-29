"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, Heart, CheckCircle2, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { SectionHeader } from "@/components/SectionHeader";
import { AjrakSeal } from "./AjrakPattern";

export function TheMovementSection() {
  const { t } = useLanguage();

  return (
    <section id="the-movement" className="section-surface section-surface--warm py-20 md:py-28 text-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow={t.theMovement.badge} title={t.theMovement.title} />

        {/* 3 Core Manifestos */}
        <div data-scroll-reveal data-scroll-stagger className="space-y-6 max-w-4xl mx-auto mb-16">
          {/* 1: The Inheritance */}
          <div className="sand-card p-8 sm:p-10">
            <div className="flex items-center gap-3 mb-3">
              <AjrakSeal size={32} />
              <h3 className="font-serif text-2xl font-normal text-stone-900">
                {t.theMovement.inheritance.title}
              </h3>
            </div>
            <p className="text-sm text-stone-600 leading-relaxed font-normal">
              {t.theMovement.inheritance.desc}
            </p>
          </div>

          {/* 2: The Global Village */}
          <div className="sand-card p-8 sm:p-10">
            <div className="flex items-center gap-3 mb-3 text-gold-ink">
              <Sparkles className="w-5 h-5 text-gold-ink" />
              <h3 className="font-serif text-2xl font-normal text-stone-900">
                {t.theMovement.globalVillage.title}
              </h3>
            </div>
            <p className="text-sm text-stone-600 leading-relaxed font-normal">
              {t.theMovement.globalVillage.desc}
            </p>
          </div>

          {/* 3: Build Here, Stay Here */}
          <div className="sand-card p-8 sm:p-10 border-s-4 border-s-gold">
            <div className="flex items-center gap-3 mb-3 text-gold-ink">
              <Heart className="w-5 h-5 text-gold-ink" />
              <h3 className="font-serif text-2xl font-normal text-stone-900">
                {t.theMovement.buildHere.title}
              </h3>
            </div>
            <p className="text-sm text-stone-600 leading-relaxed font-normal">
              {t.theMovement.buildHere.desc}
            </p>
          </div>
        </div>

        {/* 10-Year Picture */}
        <div data-scroll-reveal className="sand-card p-8 sm:p-12 max-w-4xl mx-auto mb-16">
          <div className="text-center mb-8">
            <h3 className="font-serif text-2xl sm:text-3xl font-normal text-stone-900">
              {t.theMovement.tenYearPicture.title}
            </h3>
            <p className="text-xs text-gold-ink font-semibold mt-1">
              {t.theMovement.tenYearPicture.desc}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {t.theMovement.tenYearPicture.points.map((point, idx) => (
              <div
                key={idx}
                className="sand-card-inset p-3.5 flex items-start gap-2.5 text-sm text-stone-700 md:last:odd:col-span-2"
              >
                <CheckCircle2 className="w-4 h-4 text-gold-ink shrink-0 mt-0.5" />
                <span>{point}</span>
              </div>
            ))}
          </div>

        </div>

        {/* Invitation CTA */}
        <div data-scroll-reveal className="text-center max-w-2xl mx-auto">
          <p className="font-serif text-xl sm:text-2xl font-normal text-stone-900 mb-6 leading-relaxed">
            “{t.theMovement.invitation}”
          </p>
          <Link href="/be-our-partner/" className="btn-amber-arrow">
            <span className="btn-text">{t.common.joinTheMovementCta}</span>
            <span className="btn-arrow-box">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
