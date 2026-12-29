"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Building2, ChevronDown, Factory, Handshake, Menu, Rocket, X } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { Language } from "@/lib/content";
import { BRAND_NAME } from "@/lib/site";
import { Logo } from "@/components/Picture";

const initiativeSectionIds = ["four-engines", "business-growth", "innovation-lab", "evening-academy", "global-bridge"];
const trackedSectionIds = ["home", "why-we-exist", "problem-strip", ...initiativeSectionIds, "the-proof", "sehwan-campus", "the-movement", "join-us"];
const PARTNER_PATH = "/be-our-partner/";

const languages: { code: Language; label: string; title: string }[] = [
  { code: "sd", label: "سنڌي", title: "سنڌي ٻولي" },
  { code: "ur", label: "اردو", title: "اردو زبان" },
  { code: "en", label: "EN", title: "English" }
];

function LanguageSwitcher({ className = "", buttonClass }: { className?: string; buttonClass: string }) {
  const { language, setLanguage } = useLanguage();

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
function useActiveSection(pathname: string) {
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
    return () => {
      observer.disconnect();
      setActive(null);
    };
  }, [pathname]);

  return active;
}

export function Navbar() {
  const { t } = useLanguage();
  const pathname = usePathname();
  const isPartnerPage = pathname.startsWith("/be-our-partner");
  const activeSection = useActiveSection(pathname);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileInitiativesOpen, setMobileInitiativesOpen] = useState(false);
  const [initiativesOpen, setInitiativesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const closeMenus = () => {
    setInitiativesOpen(false);
    setMenuOpen(false);
  };

  useEffect(() => {
    if (!initiativesOpen && !menuOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!dropdownRef.current?.contains(event.target as Node)) setInitiativesOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (menuOpen) menuButtonRef.current?.focus();
      setInitiativesOpen(false);
      setMenuOpen(false);
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [initiativesOpen, menuOpen]);

  const isActive = (id: string) => activeSection === id;
  const isInitiativesActive = activeSection !== null && initiativeSectionIds.includes(activeSection);
  const linkState = (active: boolean) => (active ? "bg-gold/15 text-gold-soft" : "text-stone-200 hover:bg-white/5 hover:text-white");
  const desktopLink = "nav-link whitespace-nowrap rounded-lg px-2 py-1.5 transition-colors duration-200 2xl:px-2.5";
  const mobileLink = "flex min-h-12 items-center rounded-lg px-3 transition-colors duration-200";

  const initiatives = [
    { id: "business-growth", label: t.nav.smeNav, sub: t.nav.smeNavSub, Icon: Factory },
    { id: "innovation-lab", label: t.nav.studentIncubator, sub: t.nav.studentIncubatorSub, Icon: Rocket },
    { id: "evening-academy", label: t.nav.eveningAcademyNav, sub: t.nav.eveningAcademyNavSub, Icon: Building2 },
    { id: "global-bridge", label: t.nav.globalBridge, sub: t.globalBridge.subtitle, Icon: ArrowUpRight }
  ];
  const sectionLinks = [
    { id: "the-proof", label: t.nav.theProof },
    { id: "sehwan-campus", label: t.nav.sehwanHub },
    { id: "the-movement", label: t.nav.theMovement }
  ];

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 px-3 sm:top-5 sm:px-6">
      <div className="navbar-pill pointer-events-auto mx-auto flex w-full max-w-[1440px] items-center justify-between gap-2 rounded-full border border-white/12 px-4 py-1.5 text-white sm:px-6 xl:gap-3">
        <Link href="/#home" onClick={closeMenus} className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          <Logo width={74} priority className="h-16 w-[74px] shrink-0" />
          <span className="flex flex-col">
            <span className="whitespace-nowrap font-serif text-lg leading-tight tracking-tight">{BRAND_NAME}</span>
            <span className="hidden whitespace-nowrap text-[11px] text-gold-soft 2xl:block">{t.common.brandSubtitle}</span>
          </span>
        </Link>

        <nav aria-label={t.common.exploreTitle} className="hidden shrink items-center gap-0.5 text-[13px] font-medium xl:flex 2xl:gap-1">
          <Link href="/#why-we-exist" aria-current={isActive("why-we-exist") ? "location" : undefined} className={`${desktopLink} ${linkState(isActive("why-we-exist"))}`}>
            {t.nav.whyWeExist}
          </Link>

          <div ref={dropdownRef} className="relative" onMouseEnter={() => setInitiativesOpen(true)} onMouseLeave={() => setInitiativesOpen(false)}>
            <button
              type="button"
              onClick={() => setInitiativesOpen(true)}
              aria-expanded={initiativesOpen}
              aria-haspopup="true"
              aria-controls="initiatives-menu"
              className={`flex cursor-pointer items-center gap-1 ${desktopLink} ${linkState(isInitiativesActive)}`}
            >
              {t.nav.initiatives}
              <ChevronDown className={`h-3.5 w-3.5 shrink-0 transition-transform duration-300 ${initiativesOpen ? "rotate-180" : ""}`} />
            </button>

            <div id="initiatives-menu" data-open={initiativesOpen || undefined} className="nav-dropdown absolute start-0 top-full w-72 pt-3">
              <div className="rounded-2xl border border-white/12 bg-earth-panel p-2 shadow-2xl shadow-black/40">
                {initiatives.map(({ id, label, sub, Icon }) => (
                  <Link
                    key={id}
                    href={`/#${id}`}
                    onClick={closeMenus}
                    aria-current={isActive(id) ? "location" : undefined}
                    className={`flex items-start gap-3 rounded-xl p-3 transition-colors duration-200 ${isActive(id) ? "bg-gold/15" : "hover:bg-white/5"}`}
                  >
                    <Icon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    <span>
                      <span className="block font-semibold text-white">{label}</span>
                      <span className="mt-0.5 block text-xs text-stone-300">{sub}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {sectionLinks.map(({ id, label }) => (
            <Link key={id} href={`/#${id}`} aria-current={isActive(id) ? "location" : undefined} className={`${desktopLink} ${linkState(isActive(id))}`}>
              {label}
            </Link>
          ))}
          <Link
            href={PARTNER_PATH}
            aria-current={isPartnerPage ? "page" : undefined}
            className={`ms-1.5 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 py-2 font-semibold transition-colors duration-200 ${
              isPartnerPage ? "border-cta bg-cta text-cta-ink" : "border-gold/70 text-gold-soft hover:bg-gold/15"
            }`}
          >
            <Handshake aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
            {t.nav.partner}
          </Link>
        </nav>

        <div className="flex shrink-0 items-center gap-2 2xl:gap-3">
          <LanguageSwitcher className="hidden p-0.5 text-xs xl:flex" buttonClass="px-2.5 py-1" />
          <Link href="/#join-us" className="press hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-cta px-4 py-2 text-[13px] font-semibold text-cta-ink hover:bg-cta-hover xl:flex">
            {t.nav.joinUs}
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
          </Link>
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="mobile-menu-toggle grid h-11 w-11 place-items-center rounded-full text-stone-200 transition-colors hover:bg-white/10 xl:hidden"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-navigation"
        aria-label={t.nav.initiatives}
        data-open={menuOpen || undefined}
        className="mobile-navigation-drawer pointer-events-auto mx-auto mt-2 max-w-6xl overflow-y-auto rounded-3xl border border-white/12 bg-earth-panel p-4 text-[15px] font-medium text-white shadow-2xl xl:hidden"
      >
        <LanguageSwitcher className="mb-3 flex p-1 text-sm" buttonClass="min-h-10 flex-1 px-3" />
        <Link href="/#why-we-exist" onClick={closeMenus} className={`${mobileLink} ${linkState(isActive("why-we-exist"))}`}>
          {t.nav.whyWeExist}
        </Link>
        <button
          type="button"
          onClick={() => setMobileInitiativesOpen(!mobileInitiativesOpen)}
          aria-expanded={mobileInitiativesOpen}
          className={`${mobileLink} w-full justify-between ${linkState(isInitiativesActive)}`}
        >
          {t.nav.initiatives}
          <ChevronDown className={`h-4 w-4 text-gold transition-transform duration-300 ${mobileInitiativesOpen ? "rotate-180" : ""}`} />
        </button>
        <div className="disclosure" data-open={mobileInitiativesOpen || undefined}>
          <div className="ps-3">
            {initiatives.map(({ id, label, Icon }) => (
              <Link key={id} href={`/#${id}`} onClick={closeMenus} className={`${mobileLink} gap-3 ${linkState(isActive(id))}`}>
                <Icon className="h-4 w-4 shrink-0 text-gold" />
                {label}
              </Link>
            ))}
          </div>
        </div>
        {sectionLinks.map(({ id, label }) => (
          <Link key={id} href={`/#${id}`} onClick={closeMenus} className={`${mobileLink} ${linkState(isActive(id))}`}>
            {label}
          </Link>
        ))}
        <div className="mt-3 grid grid-cols-2 gap-2 border-t border-white/10 pt-4 text-sm">
          <Link href={PARTNER_PATH} onClick={closeMenus} aria-current={isPartnerPage ? "page" : undefined} className="press flex min-h-12 items-center justify-center gap-1.5 rounded-full border border-gold/70 px-2 text-center font-semibold text-gold-soft">
            {t.nav.partner}
          </Link>
          <Link href="/#join-us" onClick={closeMenus} className="press flex min-h-12 items-center justify-center gap-1.5 rounded-full bg-cta px-2 text-center font-semibold text-cta-ink">
            {t.nav.joinUs}
            <ArrowUpRight className="h-4 w-4 shrink-0" />
          </Link>
        </div>
      </nav>
    </header>
  );
}
