"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { X, CheckCircle2, Phone, Sparkles, Send, Users, AlertCircle, MessageSquare } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { contentMap } from "@/lib/content";
import { BRAND_NAME, whatsAppUrl } from "@/lib/site";

export type ModalType = "build-day" | "lab-bench";

const tracks = ["trackAI", "track3D", "trackMedia", "trackPitch"] as const;
type Track = (typeof tracks)[number];

interface ModalProps {
  onClose: () => void;
  type: ModalType;
}

export function ActionModal({ onClose, type }: ModalProps) {
  const { t, isRTL } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [formData, setFormData] = useState<{ name: string; phone: string; track: Track; notes: string }>({
    name: "",
    phone: "",
    track: "trackAI",
    notes: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      setErrorMessage(t.common.validationName);
      return;
    }
    const cleanPhone = formData.phone.replace(/[^0-9]/g, "");
    if (cleanPhone.length < 10) {
      setErrorMessage(t.common.validationPhone);
      return;
    }

    setErrorMessage("");
    setSubmitted(true);
    void import("canvas-confetti").then(({ default: confetti }) => confetti({
      disableForReducedMotion: true,
      particleCount: 80,
      spread: 60,
      origin: { y: 0.6 },
      colors: ["#d97706", "#161412", "#f4efea"]
    }));
  };

  const dialogRef = useRef<HTMLDivElement>(null);

  // Keep keyboard focus and scrolling inside the dialog, and give focus back afterwards.
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    dialogRef.current?.querySelector<HTMLElement>("input")?.focus({ preventScroll: true });
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
      opener?.focus({ preventScroll: true });
    };
  }, []);

  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    if (event.key === "Escape") onClose();
    if (event.key !== "Tab" || !dialogRef.current) return;
    const items = dialogRef.current.querySelectorAll<HTMLElement>("a[href], button, input, select");
    const first = items[0];
    const last = items[items.length - 1];
    const leaving = event.shiftKey ? first : last;
    if (document.activeElement === leaving || !dialogRef.current.contains(document.activeElement)) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
    }
  }, [onClose]);

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  // No form backend exists: the request is handed to WhatsApp for the visitor to send.
  // The team reads requests in English, whichever language the visitor used.
  const labels = contentMap.en.common;
  const requestUrl = whatsAppUrl(
    [
      `${BRAND_NAME}: ${type === "build-day" ? labels.saturdayBuildDayTitle : labels.labBenchTitle}`,
      `Name: ${formData.name.trim()}`,
      `Phone: ${formData.phone.trim()}`,
      type === "build-day" ? `Track: ${labels[formData.track]}` : `Idea: ${formData.notes.trim() || "-"}`
    ].join("\n")
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 animate-in fade-in duration-200"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="action-modal-title"
        className="dialog-panel relative w-full max-w-lg max-h-[calc(100dvh-2rem)] overflow-y-auto text-white p-6 sm:p-8"
        dir={isRTL ? "rtl" : "ltr"}
      >
        <button
          type="button"
          onClick={onClose}
          className={`absolute top-5 ${isRTL ? "left-5" : "right-5"} p-2 rounded-full text-stone-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer`}
          aria-label={t.common.close}
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-gold/15 text-gold flex items-center justify-center border border-gold/30">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <h3 id="action-modal-title" className="font-serif text-2xl font-normal text-white">
              {t.common.registrationReceived}
            </h3>
            <p className="text-sm text-stone-400 max-w-sm mx-auto">
              {t.common.registrationReceivedDesc}
            </p>
            <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
              <a
                href={requestUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full press bg-cta hover:bg-cta-hover text-cta-ink font-semibold text-xs shadow-sm transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                {t.common.openWhatsAppChat}
              </a>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 rounded-full bg-white/10 hover:bg-white/15 text-white font-semibold text-xs transition-colors cursor-pointer"
              >
                {t.common.done}
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2.5 rounded-xl bg-gold/15 text-gold border border-gold/25">
                {type === "build-day" && <Sparkles className="w-5 h-5" />}
                {type === "lab-bench" && <Users className="w-5 h-5" />}
              </div>
              <div>
                <h3 id="action-modal-title" className="font-serif text-xl sm:text-2xl font-normal text-white">
                  {type === "build-day" && t.common.saturdayBuildDayTitle}
                  {type === "lab-bench" && t.common.labBenchTitle}
                </h3>
                <p className="text-xs text-gold font-mono">{t.common.modalSubtitle}</p>
                {type === "lab-bench" && <p className="mt-1 text-xs text-stone-400">{t.common.buildersCardDesc}</p>}
              </div>
            </div>

            {errorMessage && (
              <div role="alert" className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-300 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            <form noValidate onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
              <div>
                <label htmlFor="modal-full-name" className="block text-xs font-semibold text-stone-300 mb-1">
                  {t.common.fullName}
                </label>
                <input
                  id="modal-full-name"
                  required
                  type="text"
                  placeholder={t.common.fullNamePlaceholder}
                  value={formData.name}
                  onChange={(e) => {
                    setFormData({ ...formData, name: e.target.value });
                    if (errorMessage) setErrorMessage("");
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/20 text-white placeholder-stone-400 text-base focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/40"
                />
              </div>

              <div>
                <label htmlFor="modal-phone" className="block text-xs font-semibold text-stone-300 mb-1">
                  {t.common.whatsAppNumber}
                </label>
                <div className="relative">
                  <Phone className={`w-4 h-4 text-stone-400 absolute top-3 ${isRTL ? "right-3" : "left-3"}`} />
                  <input
                    id="modal-phone"
                    required
                    type="tel"
                    placeholder="0300 1234567"
                    value={formData.phone}
                    onChange={(e) => {
                      setFormData({ ...formData, phone: e.target.value });
                      if (errorMessage) setErrorMessage("");
                    }}
                    className={`w-full ${isRTL ? "pe-9 ps-3.5" : "ps-9 pe-3.5"} py-2.5 rounded-xl bg-white/5 border border-white/20 text-white placeholder-stone-400 text-base focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/40`}
                  />
                </div>
              </div>

              {type === "build-day" && (
                <div>
                  <label htmlFor="modal-track" className="block text-xs font-semibold text-stone-300 mb-1">
                    {t.common.workshopTrack}
                  </label>
                  <select
                    id="modal-track"
                    value={formData.track}
                    onChange={(e) => setFormData({ ...formData, track: e.target.value as Track })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-earth-deep border border-white/10 text-white text-base focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/40"
                  >
                    {tracks.map((track) => (
                      <option key={track} value={track}>{t.common[track]}</option>
                    ))}
                  </select>
                </div>
              )}

              {type === "lab-bench" && (
                <div>
                  <label htmlFor="modal-project-summary" className="block text-xs font-semibold text-stone-300 mb-1">
                    {t.common.projectSummary}
                  </label>
                  <input
                    id="modal-project-summary"
                    type="text"
                    placeholder={t.common.labBenchPlaceholder}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/20 text-white placeholder-stone-400 text-base focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/40"
                  />
                </div>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 px-4 rounded-full press bg-cta hover:bg-cta-hover text-cta-ink font-bold flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{type === "build-day" ? t.common.registerBuildDayCta : t.common.submitRequest}</span>
                </button>
              </div>

              <p className="text-[11px] text-center text-stone-400">
                {t.common.modalNote}
              </p>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
