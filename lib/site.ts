// Brand and contact settings in one place.
export const BRAND_NAME = "Indus Vision 2050";

// The one address used for the sitemap, robots.txt, canonical and social tags and structured data.
// Keep the "www": Vercel redirects the bare domain to it. No trailing slash.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.indusvision2050.org").replace(/\/+$/, "");

// Where each of the four parts is explained on the homepage
export const engineAnchors: Record<string, string> = {
  sme: "#business-growth",
  incubator: "#innovation-lab",
  academy: "#evening-academy",
  bridge: "#global-bridge"
};

export const WHATSAPP_NUMBER = "923468204081";

// The film in the hero. Set to null to show the "What we do" panel there instead.
export const HERO_VIDEO: string | null = "/video/indus-vision-2050.mp4";
// Without size or extension, see components/Picture.tsx
export const HERO_VIDEO_POSTER = "/video/indus-vision-2050-poster";

export function whatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
