"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { Language, contentMap } from "@/lib/content";
import { BRAND_NAME } from "@/lib/site";
import { REGISTRATION_PATH } from "@/lib/registration";
import { Logo } from "@/components/Picture";

const trackedSectionIds = ["home", "challenge", "our-model", "vision", "partners"];

const allLanguages: { code: Language; label: string; title: string }[] = [
  { code: "sd", label: "سنڌي", title: "سنڌي ٻولي" },
  { code: "ur", label: "اردو", title: "اردو زبان" },
  { code: "en", label: "EN", title: "English" }
];
const languages = allLanguages.filter(({ code }) => contentMap[code]);

function LanguageSwitcher({ className = "", buttonClass }: { className?: string; buttonClass: string }) {
  const { language, setLanguage } = useLanguage();
  if (languages.length < 2) return null;

  return (
    <div role="group" aria-label="Language" className={`items-center rounded-full border border-white/10 bg-white/10 font-medium text-stone-200 ${className}`}>
      {languages.map(({ code, label, title }) => (
        <button
          key={code}
          type="button"
          lang={code}
          title={title}
          aria-pressed={language === code}
          onClick={() => setLanguage(code)}
          className={`cursor-pointer rounded-full transition-colors duration-200 ${buttonClass} ${
            language === code ? "bg-white font-bold text-stone-900" : "hover:bg-white/10 hover:text-white"
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

/** The section currently behind the navbar, tracked without reading layout on every scroll. */
function useActiveSection() {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) visible.add(target.id);
          else visible.delete(target.id);
        }
        setActive(trackedSectionIds.findLast((id) => visible.has(id)) ?? null);
      },
      // A single line one fifth of the way down the screen
      { rootMargin: "-20% 0px -79.9% 0px" }
    );
    trackedSectionIds.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  return active;
}

export function Navbar() {
  const { t } = useLanguage();
  const activeSection = useActiveSection();
  const onRegisterPage = usePathname().startsWith(REGISTRATION_PATH);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      menuButtonRef.current?.focus();
      setMenuOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const isActive = (id: string) => activeSection === id;
  const linkState = (active: boolean) => (active ? "bg-gold/15 text-gold-soft" : "text-stone-200 hover:bg-white/5 hover:text-white");
  const desktopLink = "nav-link whitespace-nowrap px-3.5 py-2";
  const mobileLink = "flex min-h-12 items-center rounded-lg px-3 transition-colors duration-200";

  const sectionLinks = [
    { id: "challenge", label: t.nav.challenge },
    { id: "our-model", label: t.nav.model },
    { id: "vision", label: t.nav.vision },
    { id: "partners", label: t.nav.partners }
  ];

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 px-3 sm:top-5">
      <div className="navbar-pill pointer-events-auto mx-auto flex w-full max-w-[1680px] items-center justify-between gap-2 rounded-full border border-white/12 px-4 py-1.5 text-white sm:px-6 xl:gap-3">
        <Link href="/#home" onClick={closeMenu} className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          <Logo width={74} priority className="h-16 w-[74px] shrink-0" />
          <span className="flex flex-col">
            <span className="whitespace-nowrap font-serif text-lg leading-tight tracking-tight">{BRAND_NAME}</span>
            <span className="hidden whitespace-nowrap text-[11px] text-gold-soft 2xl:block">{t.meta.slogan}</span>
          </span>
        </Link>

        <nav aria-label={t.nav.menu} className="hidden shrink items-center gap-1 text-[13px] font-medium xl:flex">
          {sectionLinks.map(({ id, label }) => (
            <Link key={id} href={`/#${id}`} aria-current={isActive(id) ? "location" : undefined} className={`${desktopLink} ${isActive(id) ? "text-gold-soft" : "text-stone-200"}`}>
              {label}
            </Link>
          ))}
          <Link href={REGISTRATION_PATH} aria-current={onRegisterPage ? "page" : undefined} className={`${desktopLink} ${onRegisterPage ? "text-gold-soft" : "text-stone-200"}`}>
            {t.nav.register}
          </Link>
        </nav>

        <div className="flex shrink-0 items-center gap-2 2xl:gap-3">
          <LanguageSwitcher className="hidden p-0.5 text-xs xl:flex" buttonClass="px-2.5 py-1" />
          <Link href="/#partners" className="press hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-cta px-4 py-2 text-[13px] font-semibold text-cta-ink hover:bg-cta-hover xl:flex">
            {t.nav.partnerWithUs}
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
          </Link>
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="mobile-menu-toggle grid h-11 w-11 place-items-center rounded-full text-stone-200 transition-colors hover:bg-white/10 xl:hidden"
            aria-label={t.nav.menu}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-navigation"
        aria-label={t.nav.menu}
        data-open={menuOpen || undefined}
        className="mobile-navigation-drawer pointer-events-auto mx-auto mt-2 max-w-6xl overflow-y-auto rounded-3xl border border-white/12 bg-teal-panel p-4 text-[15px] font-medium text-white shadow-2xl xl:hidden"
      >
        <LanguageSwitcher className="mb-3 flex p-1 text-sm" buttonClass="min-h-10 flex-1 px-3" />
        {sectionLinks.map(({ id, label }) => (
          <Link key={id} href={`/#${id}`} onClick={closeMenu} className={`${mobileLink} ${linkState(isActive(id))}`}>
            {label}
          </Link>
        ))}
        <Link href={REGISTRATION_PATH} onClick={closeMenu} aria-current={onRegisterPage ? "page" : undefined} className={`${mobileLink} ${linkState(onRegisterPage)}`}>
          {t.nav.register}
        </Link>
        <div className="mt-3 border-t border-white/10 pt-4 text-sm">
          <Link href="/#partners" onClick={closeMenu} className="press flex min-h-12 items-center justify-center gap-1.5 rounded-full bg-cta px-2 text-center font-semibold text-cta-ink">
            {t.nav.partnerWithUs}
            <ArrowUpRight className="h-4 w-4 shrink-0" />
          </Link>
        </div>
      </nav>
    </header>
  );
}
