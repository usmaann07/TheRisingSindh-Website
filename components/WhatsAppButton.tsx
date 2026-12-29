"use client";

import React, { useState } from "react";
import { MessageSquare, PhoneCall, X, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { whatsAppUrl } from "@/lib/site";

export function WhatsAppButton() {
  const { t, isRTL } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const whatsappUrl = whatsAppUrl(t.common.whatsappIntro);

  return (
    <div className={`whatsapp-contact fixed bottom-6 ${isRTL ? "left-6 items-start" : "right-6 items-end"} z-40 flex flex-col`}>
      {isOpen && (
        <div 
          className="sand-card-dark mb-3 w-72 p-4 text-white animate-in fade-in slide-in-from-bottom-2 duration-150"
          dir={isRTL ? "rtl" : "ltr"}
        >
          <div className="flex items-center justify-between pb-2 border-b border-white/10">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
              <span className="text-xs font-semibold text-gold">
                {t.common.contactDesk}
              </span>
            </div>
            <button
              type="button"
              aria-label={t.common.close}
              onClick={() => setIsOpen(false)}
              className="text-stone-300 hover:text-white p-1 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="py-2.5 text-xs text-stone-300 leading-relaxed font-normal">
            {t.common.contactDeskSub}
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2.5 px-3 rounded-full press bg-cta hover:bg-cta-hover text-cta-ink font-semibold text-xs flex items-center justify-center gap-1.5 transition-all shadow-xs"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>{t.common.openWhatsAppChat}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      )}

      {/* Floating trigger button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-3 bg-earth-deep hover:bg-earth-panel text-white font-medium rounded-full shadow-2xl transition-all duration-200 hover:scale-105 border border-white/15 cursor-pointer"
        aria-label="Contact via WhatsApp"
      >
        <span className="w-2 h-2 rounded-full bg-gold" />
        <PhoneCall className="w-4 h-4 text-white" />
        <span className="text-xs font-semibold tracking-wide">
          {t.common.whatsAppLabel}
        </span>
      </button>
    </div>
  );
}
