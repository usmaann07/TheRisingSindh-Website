"use client";

import React from "react";
import { PhoneCall } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { whatsAppUrl } from "@/lib/site";
import { generalMessage } from "@/lib/whatsapp-messages";

export function WhatsAppButton() {
  const { t } = useLanguage();

  return (
    <div className="whatsapp-contact fixed bottom-6 end-6 z-40">
      <a
        href={whatsAppUrl(generalMessage)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.closing.whatsApp}
        className="flex items-center gap-2 px-4 py-3 bg-teal-deep hover:bg-teal-panel text-white font-medium rounded-full shadow-2xl transition-all duration-200 hover:scale-105 border border-white/15"
      >
        <span className="w-2 h-2 rounded-full bg-gold" />
        <PhoneCall className="w-4 h-4 text-white" />
        <span className="text-xs font-semibold tracking-wide">WhatsApp</span>
      </a>
    </div>
  );
}
