"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { Picture } from "@/components/Picture";

export function TheTurnSection() {
  const { t } = useLanguage();

  return (
    <section id="why-we-exist" className="section-surface section-surface--warm py-20 md:py-28 text-stone-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Split Showcase (Exact Webflow Inspo Screenshot Lower Half) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Framed Documentary Photograph with Rounded Corners */}
          <div
            data-scroll-reveal
            data-scroll-direction="left"
            className="lg:col-span-6 relative"
          >
            <div className="sand-card overflow-hidden p-2">
              <div className="overflow-hidden rounded-[14px]">
                <Picture
                  src="/images/innovation-hub"
                  widths={[480, 737]}
                  width={737}
                  height={553}
                  sizes="(min-width: 1024px) 45vw, 92vw"
                  alt={t.common.makersInnovationHub}
                  className="parallax-image aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right: Editorial Serif Headline & Amber CTA Button */}
          <div
            data-scroll-reveal
            data-scroll-direction="right"
            className="lg:col-span-6 space-y-6"
          >
            <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-widest text-gold-ink">
              <span aria-hidden="true" className="h-px w-6 bg-current" />
              {t.theTurn.badge}
            </p>

            <h2 className="font-serif text-4xl font-normal leading-[1.1] tracking-tight text-stone-900 sm:text-5xl lg:text-6xl">
              {t.theTurn.title}
            </h2>

            <p className="max-w-lg text-base leading-relaxed text-stone-600">
              {t.theTurn.description}
            </p>

            <div className="pt-2">
              <a
                href="#four-engines"
                className="btn-amber-arrow"
              >
                <span className="btn-text">
                  {t.theTurn.cta}
                </span>
                <span className="btn-arrow-box">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
