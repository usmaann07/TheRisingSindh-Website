"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { useActionModal } from "@/components/ActionModalProvider";
import { useLanguage } from "@/lib/language-context";
import { SectionHeader } from "@/components/SectionHeader";

export function InnovationLabSection() {
  const openModal = useActionModal();
  const { t } = useLanguage();

  return (
    <section id="innovation-lab" className="section-surface section-surface--ivory py-20 md:py-28 text-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t.nav.studentIncubator}
          title={t.sehwanCampus.innovationLab.title}
          subtitle={t.sehwanCampus.innovationLab.desc}
        />

        <div data-scroll-reveal data-scroll-stagger className="mx-auto grid max-w-5xl grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
          {t.sehwanCampus.innovationLab.benches.map((bench, idx) => (
            <div key={idx} className="sand-card p-6">
              <span className="font-serif text-3xl font-light text-gold-ink">0{idx + 1}</span>
              <p className="mt-3 text-base leading-relaxed text-stone-800">{bench}</p>
            </div>
          ))}
        </div>

        <div data-scroll-reveal className="mt-10 text-center">
          <button type="button" onClick={() => openModal("lab-bench")} className="btn-amber-arrow">
            <span className="btn-text">{t.common.applyForBenchCta}</span>
            <span className="btn-arrow-box"><ArrowUpRight className="h-4 w-4" /></span>
          </button>
        </div>
      </div>
    </section>
  );
}
