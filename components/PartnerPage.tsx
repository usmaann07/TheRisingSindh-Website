"use client";

import React, { useState } from "react";
import { ArrowUpRight, GraduationCap, HandHeart, TrendingUp, Users } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CustomCursor } from "@/components/CustomCursor";
import { ScrollReveal } from "@/components/ScrollReveal";
import { PartnerForm, PartnerCategory } from "@/components/PartnerForm";
import { useLanguage } from "@/lib/language-context";

const icons = [GraduationCap, Users, TrendingUp, HandHeart];

export function PartnerPage() {
  const { t } = useLanguage();
  const [category, setCategory] = useState<PartnerCategory | "">("");
  const copy = t.partner;

  const openForm = (next?: PartnerCategory) => {
    if (next) setCategory(next);
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("partner-inquiry")?.scrollIntoView({ behavior: smooth ? "smooth" : "auto" });
    document.getElementById("partner-name")?.focus({ preventScroll: true });
  };

  return (
    <div className="partner-premium ambient min-h-screen text-stone-100 selection:bg-gold selection:text-white relative">
      <Navbar />

      <main>
        {/* Hero: no id, so the mobile section padding rules do not remove the navbar clearance */}
        <section className="pt-36 pb-12 sm:pt-48 sm:pb-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <div className="hero-entrance flex items-center justify-center gap-4 text-[11px] font-semibold tracking-[0.3em] text-gold uppercase">
              <span className="partner-rule" />
              <span>{copy.eyebrow}</span>
              <span className="partner-rule partner-rule--end" />
            </div>
            <h1 className="hero-entrance hero-line [--d:100ms] partner-title mt-6 font-serif text-5xl sm:text-7xl font-normal tracking-tight leading-[1.15] pb-2">
              {copy.title}
            </h1>
            <p className="hero-entrance [--d:240ms] mt-4 mx-auto max-w-2xl text-sm sm:text-lg text-stone-300 leading-relaxed">
              {copy.subtitle}
            </p>
            <div className="hero-entrance [--d:340ms] mt-9">
              <button type="button" onClick={() => openForm()} className="btn-amber-arrow !rounded-full">
                <span className="btn-text">{copy.heroCta}</span>
                <span className="btn-arrow-box">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </button>
            </div>
          </div>
        </section>

        <section id="partner-why" className="py-10 md:py-14">
          <div className="hero-entrance [--d:420ms] partner-quote max-w-3xl mx-auto px-4 sm:px-6 text-center">
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-white tracking-tight leading-tight">
              {copy.introTitle}
            </h2>
            <p className="mt-4 text-sm sm:text-base text-stone-300 leading-relaxed">{copy.intro}</p>
          </div>
        </section>

        <section id="partner-categories" className="py-10 md:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 data-scroll-reveal className="mb-12 text-center font-serif text-3xl sm:text-5xl font-normal text-white tracking-tight">
              {copy.categoriesTitle}
            </h2>
            <div data-scroll-reveal data-scroll-stagger className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
              {copy.categories.map((item, idx) => {
                const Icon = icons[idx];
                return (
                  <article key={item.id} className="partner-card flex flex-col items-center p-7 sm:p-10 text-center">
                    <span className="font-serif text-sm tracking-[0.3em] text-gold">0{idx + 1}</span>
                    <span className="partner-medallion mt-4">
                      <Icon className="w-6 h-6 text-gold" />
                    </span>
                    <h3 className="mt-5 font-serif text-2xl font-normal text-white">{item.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-stone-300">{item.description}</p>
                    <ul className="mt-6 mb-8 w-full border-t border-white/10 text-sm text-stone-300">
                      {item.points.map((point) => (
                        <li key={point} className="border-b border-white/10 py-2.5">{point}</li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={() => openForm(item.id as PartnerCategory)}
                      className="btn-amber-arrow !rounded-full mt-auto"
                    >
                      <span className="btn-text">{item.cta}</span>
                      <span className="btn-arrow-box">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </button>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="partner-inquiry" className="py-10 md:py-16">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-10">
              <h2 className="font-serif text-3xl sm:text-5xl font-normal text-white tracking-tight">{copy.formTitle}</h2>
              <p className="mt-3 text-sm text-stone-300">{copy.formIntro}</p>
            </div>
            <PartnerForm category={category} onCategoryChange={setCategory} />
          </div>
        </section>

        <section id="partner-closing" className="pt-10 pb-16 md:pt-16 md:pb-24">
          <div data-scroll-reveal className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
            <span className="partner-rule partner-rule--center" />
            <h2 className="mt-8 font-serif text-3xl sm:text-5xl font-normal text-white tracking-tight">{copy.closingTitle}</h2>
            <p className="mt-4 mb-8 text-sm sm:text-base text-stone-300 leading-relaxed">{copy.closingText}</p>
            <button type="button" onClick={() => openForm()} className="btn-amber-arrow !rounded-full">
              <span className="btn-text">{copy.heroCta}</span>
              <span className="btn-arrow-box">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </button>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
      <CustomCursor />
      <ScrollReveal />
    </div>
  );
}
