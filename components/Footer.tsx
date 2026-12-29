"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { CONTACT_EMAIL, whatsAppUrl } from "@/lib/site";
import { closingMessage } from "@/lib/whatsapp-messages";
import { Logo } from "@/components/Picture";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="section-surface section-surface--footer text-stone-300 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div data-scroll-reveal data-scroll-stagger className="mx-auto max-w-4xl pb-16 text-center md:pb-20">
          <h2 className="reveal-heading font-serif text-4xl font-normal leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {t.closing.title}
          </h2>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a href={whatsAppUrl(closingMessage)} target="_blank" rel="noopener noreferrer" className="btn-amber-arrow btn-lg">
              <span className="btn-text">{t.closing.whatsApp}</span>
              <span className="btn-arrow-box"><ArrowUpRight className="h-5 w-5" /></span>
            </a>
            <a href={`mailto:${CONTACT_EMAIL}`} className="btn-ghost">{CONTACT_EMAIL}</a>
          </div>
        </div>

        <div className="flex flex-col items-center gap-6 border-t border-white/10 pt-8 text-center text-sm leading-relaxed sm:flex-row sm:text-start">
          <Logo width={104} className="h-[90px] w-[104px] shrink-0" />
          <div className="space-y-2">
            <p className="text-white">{t.footer.line}</p>
            <p>{t.footer.note}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
