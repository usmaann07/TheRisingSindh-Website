"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, PhoneCall, ShieldCheck } from "lucide-react";
import { useActionModal } from "@/components/ActionModalProvider";
import { useLanguage } from "@/lib/language-context";
import { SectionHeader } from "@/components/SectionHeader";
import { MobileCarousel } from "@/components/MobileCarousel";
import { whatsAppUrl } from "@/lib/site";

export function JoinUsDoors() {
  const openModal = useActionModal();
  const { t } = useLanguage();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section id="join-us" className="section-surface section-surface--ivory py-20 md:py-28 text-stone-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow={t.joinUs.badge} title={t.joinUs.title} subtitle={t.common.fourDoorsSubtitle} />

        {/* 2 Primary Doors (Sand & Espresso luxury cards) */}
        <MobileCarousel
          data-scroll-reveal
          data-scroll-stagger
         
          tabIndex={0}
          aria-label={t.common.fourDoorsSubtitle}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-12"
        >
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => openModal("build-day")}
            className="sand-card-dark w-full text-start p-8 sm:p-10 text-white cursor-pointer flex flex-col justify-between min-h-[260px] group"
          >
            <div>
              <span className="text-[11px] font-semibold text-gold uppercase tracking-wider block mb-2">{t.common.forStudentsBadge}</span>
              <h3 className="font-serif text-3xl sm:text-4xl font-normal text-white tracking-tight">
                {t.joinUs.doors[0].title}
              </h3>
              <p className="text-sm text-stone-300 mt-2.5 leading-relaxed font-normal">
                {t.joinUs.doors[0].description}
              </p>
            </div>
            <div className="pt-6 flex items-center justify-between text-white font-semibold text-sm">
              <span>{t.joinUs.doors[0].ctaText}</span>
              <div className="w-9 h-9 rounded-lg bg-white/10 group-hover:bg-cta transition-colors flex items-center justify-center">
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </div>
          </button>

          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => openModal("lab-bench")}
            className="sand-card w-full text-start p-8 sm:p-10 cursor-pointer flex flex-col justify-between min-h-[260px] group"
          >
            <div>
              <span className="text-[11px] font-semibold text-gold-ink uppercase tracking-wider block mb-2">{t.common.forBuildersBadge}</span>
              <h3 className="font-serif text-3xl sm:text-4xl font-normal text-stone-900 tracking-tight">
                {t.joinUs.doors[1].title}
              </h3>
              <p className="text-sm text-stone-600 mt-2.5 leading-relaxed font-normal">
                {t.joinUs.doors[1].description}
              </p>
            </div>
            <div className="pt-6 flex items-center justify-between text-stone-900 font-semibold text-sm">
              <span>{t.joinUs.doors[1].ctaText}</span>
              <div className="w-9 h-9 rounded-lg bg-stone-100 group-hover:bg-cta group-hover:text-cta-ink transition-colors flex items-center justify-center">
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </div>
          </button>
        </MobileCarousel>

        {/* Partner door */}
        <div data-scroll-reveal className="max-w-5xl mx-auto mb-16">
          <Link href="/be-our-partner/" className="sand-card w-full p-6 flex items-center justify-between gap-4 group">
            <div>
              <div className="font-serif text-lg font-normal text-stone-900">{t.common.forPartnersBadge}</div>
              <div className="text-xs text-stone-600 mt-0.5">{t.common.partnerCardDesc}</div>
            </div>
            <div className="w-8 h-8 rounded-lg bg-stone-100 group-hover:bg-cta group-hover:text-cta-ink transition-colors flex items-center justify-center shrink-0">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </Link>
        </div>

        {/* WhatsApp Button */}
        <div data-scroll-reveal className="text-center mb-16">
          <a
            href={whatsAppUrl(t.common.whatsappIntro)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-stone-300/80 text-stone-800 hover:border-gold text-sm font-semibold press transition-colors shadow-xs"
          >
            <PhoneCall className="w-4 h-4 text-gold-ink" />
            <span>{t.common.whatsappPrompt}</span>
          </a>
        </div>

        {/* FAQs in Sand Card */}
        <div data-scroll-reveal className="max-w-3xl mx-auto mb-16">
          <div className="text-center mb-8">
            <h3 className="font-serif text-3xl font-normal text-stone-900">
              {t.common.faqTitle}
            </h3>
            <p className="text-xs text-stone-600 mt-1">{t.common.faqSubtitle}</p>
          </div>

          <div className="space-y-3">
            {t.joinUs.faqs.map((faq, idx) => (
              <div
                key={idx}
                className="sand-card overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={openFaq === idx}
                  aria-controls={`faq-${idx}`}
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full p-5 text-start flex items-center justify-between gap-4 font-serif text-lg font-normal text-stone-900 hover:text-gold-ink transition-colors cursor-pointer"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-stone-600 shrink-0 transition-transform duration-300 ${
                      openFaq === idx ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div id={`faq-${idx}`} className="disclosure" data-open={openFaq === idx || undefined}>
                  <div>
                    <p className="mx-5 border-t border-stone-200/70 pb-5 pt-3 text-sm leading-relaxed text-stone-700">{faq.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Content Governance Transparency */}
        <div data-scroll-reveal className="sand-card max-w-3xl mx-auto p-5 text-xs text-stone-600 flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-gold-ink shrink-0 mt-0.5" />
          <p>
            <strong>{t.common.bindingGovernanceTitle}</strong> {t.common.bindingGovernanceDesc}
          </p>
        </div>
      </div>
    </section>
  );
}
