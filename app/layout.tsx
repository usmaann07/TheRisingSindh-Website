import type { Metadata } from "next";
import {
  Noto_Naskh_Arabic,
  Noto_Nastaliq_Urdu,
  Playfair_Display,
  Plus_Jakarta_Sans
} from "next/font/google";
import "./site.css";
import { LanguageProvider } from "@/lib/language-context";
import { BRAND_NAME, SITE_URL } from "@/lib/site";
import { contentMap } from "@/lib/content";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair-display",
  display: "swap"
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap"
});

const notoNaskhArabic = Noto_Naskh_Arabic({
  subsets: ["arabic"],
  variable: "--font-noto-naskh-arabic",
  // Downloaded only when Sindhi or Urdu text is on the page
  preload: false,
  display: "swap"
});

const notoNastaliqUrdu = Noto_Nastaliq_Urdu({
  subsets: ["arabic"],
  variable: "--font-noto-nastaliq-urdu",
  // Downloaded only when Sindhi or Urdu text is on the page
  preload: false,
  display: "swap"
});

const { title, description, slogan } = contentMap.en.meta;
const ogImage = "/images/og-indus-vision.jpg";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/"
  },
  title,
  description,
  applicationName: BRAND_NAME,
  keywords: [
    BRAND_NAME,
    "small business growth Sindh",
    "startup incubation Sindh",
    "Evening Academy Sehwan",
    "innovation lab Sehwan",
    "Global Bridge",
    "Ali Murtaza Solangi"
  ],
  authors: [{ name: BRAND_NAME }],
  openGraph: {
    title,
    description,
    url: "/",
    siteName: BRAND_NAME,
    images: [{ url: ogImage, width: 1200, height: 630, alt: "Young builders in a maker lab" }],
    locale: "en_PK",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const schemaJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: BRAND_NAME,
    alternateName: [contentMap.sd, contentMap.ur].map((copy) => copy.meta.title.split(" | ")[0]),
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/logo/logo-emblem.png`,
    slogan,
    description,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Sehwan Sharif",
      addressRegion: "Sindh",
      addressCountry: "Pakistan"
    },
    founder: {
      "@type": "Person",
      name: "Ali Murtaza Solangi"
    }
  };

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning // the script below adds data-motion before React starts
      className={`${playfair.variable} ${plusJakarta.variable} ${notoNaskhArabic.variable} ${notoNastaliqUrdu.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (() => {
                // Scroll reveals hide content first, so only allow them when the script that shows it runs.
                if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
                  document.documentElement.dataset.motion = "";
                  setTimeout(() => {
                    if (!window.__motionReady) delete document.documentElement.dataset.motion;
                  }, 5000);
                }

                // Never let the browser re-apply an old position to a reloaded page.
                window.addEventListener("pagehide", () => {
                  history.scrollRestoration = "manual";
                });

                const navigation = performance.getEntriesByType("navigation")[0];
                if (navigation?.type !== "reload") return;

                history.scrollRestoration = "manual";
                if (window.location.hash) {
                  history.replaceState(history.state, "", window.location.pathname + window.location.search);
                }
                // "instant" matters: the site scrolls smoothly, and a smooth jump to the top can be cut short.
                const toTop = () => window.scrollTo({ top: 0, left: 0, behavior: "instant" });
                toTop();
                window.addEventListener("pageshow", () => {
                  toTop();
                  requestAnimationFrame(toTop);
                  window.setTimeout(toTop, 100);
                }, { once: true });
              })();
            `
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJsonLd) }}
        />
      </head>
      <body className="antialiased min-h-screen text-stone-900 selection:bg-cta selection:text-cta-ink font-sans">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
