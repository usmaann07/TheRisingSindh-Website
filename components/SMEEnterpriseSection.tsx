"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Factory,
  Footprints,
  NotebookPen,
  Smartphone,
  Sparkles,
  TrendingUp,
  Users,
  Wrench
} from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { SectionHeader } from "@/components/SectionHeader";

export function SMEEnterpriseSection() {
  const { t } = useLanguage();

  const getExampleIcon = (id: string) => {
    switch (id) {
      case "soap-making":
        return <Sparkles className="w-5 h-5 text-gold-ink" />;
      case "mobile-repair":
        return <Smartphone className="w-5 h-5 text-gold-ink" />;
      case "footwear-manufacturing":
        return <Footprints className="w-5 h-5 text-gold-ink" />;
      case "local-workshops":
        return <Wrench className="w-5 h-5 text-gold-ink" />;
      default:
        return <Factory className="w-5 h-5 text-gold-ink" />;
    }
  };

  const getOutcomeIcon = (idx: number) => {
    switch (idx) {
      case 0:
        return <NotebookPen className="w-4 h-4 text-gold-ink" />;
      case 1:
        return <Users className="w-4 h-4 text-gold-ink" />;
      case 2:
        return <CheckCircle2 className="w-4 h-4 text-gold-ink" />;
      case 3:
        return <TrendingUp className="w-4 h-4 text-gold-ink" />;
      default:
        return <CheckCircle2 className="w-4 h-4 text-gold-ink" />;
    }
  };

  return (
    <section id="business-growth" className="section-surface section-surface--incubator py-20 md:py-28 text-stone-900 overflow-hidden relative">
      {/* Earlier anchors, kept so links already shared still land here */}
      <span id="student-incubator" aria-hidden="true" className="absolute top-0" />
      <span id="sme-enterprises" aria-hidden="true" className="absolute top-0" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader eyebrow={t.smeEnterprises.badge} title={t.smeEnterprises.title} subtitle={t.smeEnterprises.subtitle} />

        {/* Before the loan, after the loan */}
        <div data-scroll-reveal data-scroll-stagger className="sme-concept-grid grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-16">
          <div
            className="sme-concept-card sand-card p-8 flex flex-col justify-between"
          >
            <div>
              <div className="sme-concept-heading flex items-center gap-2.5 mb-3">
                <div className="sme-concept-icon p-2 rounded-xl bg-gold/15 border border-gold/20">
                  <Building2 className="w-5 h-5 text-gold-ink" />
                </div>
                <h3 className="sme-concept-title font-serif text-2xl font-normal text-stone-900">
                  {t.smeEnterprises.whatIsSmeTitle}
                </h3>
              </div>
              <p className="text-sm text-stone-600 leading-relaxed font-normal">
                {t.smeEnterprises.whatIsSmeDesc}
              </p>
            </div>
            <div className="sme-concept-footer mt-6 pt-4 border-t border-stone-200/80 flex items-center justify-between text-xs text-stone-600">
              <span className="sme-concept-footer-primary font-mono text-gold-ink font-semibold">{t.common.smallMediumEnterprises}</span>
              <span className="sme-concept-footer-secondary">{t.common.sindhLocalEconomy}</span>
            </div>
          </div>

          <div
            className="sme-concept-card sand-card p-8 flex flex-col justify-between"
          >
            <div>
              <div className="sme-concept-heading flex items-center gap-2.5 mb-3">
                <div className="sme-concept-icon p-2 rounded-xl bg-gold/15 border border-gold/20">
                  <Factory className="w-5 h-5 text-gold-ink" />
                </div>
                <h3 className="sme-concept-title font-serif text-2xl font-normal text-stone-900">
                  {t.smeEnterprises.whyConnectTitle}
                </h3>
              </div>
              <p className="text-sm text-stone-600 leading-relaxed font-normal">
                {t.smeEnterprises.whyConnectDesc}
              </p>
            </div>
            <div className="sme-concept-footer mt-6 pt-4 border-t border-stone-200/80 flex items-center justify-between text-xs text-stone-600">
              <span className="sme-concept-footer-primary font-mono text-gold-ink font-semibold">{t.common.realWorldPractice}</span>
              <span className="sme-concept-footer-secondary">{t.common.vocationalCareerPathways}</span>
            </div>
          </div>
        </div>

        {/* Who we work with */}
        <div className="mb-20">
          <div data-scroll-reveal className="text-center max-w-3xl mx-auto mb-10">
            <h3 className="font-serif text-3xl sm:text-4xl font-normal text-stone-900">
              {t.smeEnterprises.examplesTitle}
            </h3>
            <p className="text-sm text-stone-600 mt-2 font-normal">
              {t.smeEnterprises.examplesSubtitle}
            </p>
          </div>

          <div data-scroll-reveal data-scroll-stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.smeEnterprises.examples.map((example, idx) => (
              <div
                key={example.id}
                className="sand-card p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="p-2.5 rounded-xl bg-gold/15 border border-gold/20">
                      {getExampleIcon(example.id)}
                    </div>
                    <span className="font-mono text-xs font-bold text-gold-ink">
                      0{idx + 1}
                    </span>
                  </div>

                  <div className="text-[11px] font-semibold text-gold-ink mb-1">{example.role}</div>
                  <h4 className="font-serif text-lg sm:text-xl font-normal text-stone-900 mb-2 leading-snug">
                    {example.title}
                  </h4>

                  <p className="text-sm text-stone-600 leading-relaxed font-normal">{example.businessDoes}</p>
                  <p className="mt-2 flex items-start gap-1.5 text-sm text-stone-800 leading-relaxed">
                    <TrendingUp aria-hidden="true" className="w-3.5 h-3.5 text-gold-ink shrink-0 mt-1" />
                    <span>{example.studentsLearn}</span>
                  </p>
                </div>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {example.tags.map((tag) => (
                    <li key={tag} className="px-2 py-0.5 rounded-full bg-white/80 border border-stone-200 text-[11px] text-stone-600">
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Four signs of a healthy business */}
        <div className="max-w-6xl mx-auto">
          <div data-scroll-reveal className="text-center mb-10">
            <h3 className="font-serif text-3xl font-normal text-stone-900">
              {t.smeEnterprises.learningOutcomesTitle}
            </h3>
            <p className="text-xs text-stone-600 mt-1">{t.common.learningOutcomesSub}</p>
          </div>

          <div data-scroll-reveal data-scroll-stagger className="learning-outcomes-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.smeEnterprises.learningOutcomes.map((outcome, idx) => (
              <div
                key={idx}
                className="sand-card p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 mb-2.5">
                    <div className="p-1.5 rounded-lg bg-gold/15 border border-gold/20">
                      {getOutcomeIcon(idx)}
                    </div>
                    <h4 className="font-serif text-base sm:text-lg font-normal text-stone-900">
                      {outcome.title}
                    </h4>
                  </div>
                  <p className="text-sm text-stone-600 leading-relaxed font-normal">
                    {outcome.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Action Strip */}
        <div data-scroll-reveal className="mt-16 text-center">
          <Link href="/be-our-partner/" className="btn-amber-arrow">
            <span className="btn-text">{t.nav.partner}</span>
            <span className="btn-arrow-box">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </Link>
        </div>

      </div>
    </section>
  );
}
