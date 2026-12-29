"use client";

import React, { createContext, useContext, useEffect, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { Language, SiteContent, contentMap } from "./content";

const LANGUAGE_STORAGE_KEY = "indus_vision_lang";
const languageSubscribers = new Set<() => void>();
let currentLanguage: Language = "en";

function getLanguageSnapshot(): Language {
  return currentLanguage;
}

function getServerLanguageSnapshot(): Language {
  return "en";
}

function subscribeToLanguage(onChange: () => void) {
  languageSubscribers.add(onChange);
  const handleStorage = (event: StorageEvent) => {
    if (event.key === LANGUAGE_STORAGE_KEY || event.key === null) {
      currentLanguage = event.newValue === "sd" || event.newValue === "ur"
        ? event.newValue
        : "en";
      onChange();
    }
  };

  window.addEventListener("storage", handleStorage);

  // Restore the saved choice so it survives reloads and direct page loads.
  const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
  if ((saved === "sd" || saved === "ur") && saved !== currentLanguage) {
    currentLanguage = saved;
    onChange();
  }
  return () => {
    languageSubscribers.delete(onChange);
    window.removeEventListener("storage", handleStorage);
  };
}

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: SiteContent;
  isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const language = useSyncExternalStore(
    subscribeToLanguage,
    getLanguageSnapshot,
    getServerLanguageSnapshot
  );

  const isPartnerPage = usePathname().startsWith("/be-our-partner");

  const setLanguage = (lang: Language) => {
    if (typeof window !== "undefined") {
      currentLanguage = lang;
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
      document.documentElement.dir = lang === "sd" || lang === "ur" ? "rtl" : "ltr";
      document.documentElement.lang = lang;
      languageSubscribers.forEach((onChange) => onChange());
    }
  };

  useEffect(() => {
    document.documentElement.dir = language === "sd" || language === "ur" ? "rtl" : "ltr";
    document.documentElement.lang = language;
    const copy = contentMap[language];
    const title = isPartnerPage ? copy.partner.metaTitle : copy.meta.title;
    const description = isPartnerPage ? copy.partner.metaDescription : copy.meta.description;
    const applyMetadata = () => {
      if (document.title !== title) document.title = title;
      const meta = document.querySelector('meta[name="description"]');
      if (meta && meta.getAttribute("content") !== description) meta.setAttribute("content", description);
    };
    applyMetadata();

    // Next.js writes the English metadata into the head again after hydration and navigation.
    const observer = new MutationObserver(applyMetadata);
    observer.observe(document.head, { childList: true, subtree: true, characterData: true });
    return () => observer.disconnect();
  }, [language, isPartnerPage]);

  const isRTL = language === "sd" || language === "ur";
  const t = contentMap[language];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRTL }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
