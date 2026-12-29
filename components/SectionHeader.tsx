import React from "react";

interface SectionHeaderProps {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  align?: "center" | "start";
  tone?: "light" | "dark";
}

// The one heading pattern used by every section, so size, spacing and motion stay the same.
export function SectionHeader({ eyebrow, title, subtitle, align = "center", tone = "light" }: SectionHeaderProps) {
  const dark = tone === "dark";

  return (
    <div
      data-scroll-reveal
      data-scroll-stagger
      className={`mb-12 md:mb-16 ${align === "center" ? "mx-auto max-w-4xl text-center" : "max-w-3xl"}`}
    >
      <p
        className={`mb-4 flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-widest ${
          align === "center" ? "justify-center" : ""
        } ${dark ? "text-gold" : "text-gold-ink"}`}
      >
        <span aria-hidden="true" className="h-px w-6 bg-current" />
        {eyebrow}
        {align === "center" && <span aria-hidden="true" className="h-px w-6 bg-current" />}
      </p>
      <h2
        className={`reveal-heading font-serif text-4xl font-normal leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl ${
          dark ? "text-white" : "text-stone-900"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-5 max-w-2xl text-base leading-relaxed ${align === "center" ? "mx-auto" : ""} ${
            dark ? "text-stone-300" : "text-stone-600"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
