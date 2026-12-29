// Brand and contact settings in one place.
export const BRAND_NAME = "Indus Vision 2050";

// The one address used for the sitemap, robots.txt, canonical and social tags and structured data.
// Keep the "www": Vercel redirects the bare domain to it. No trailing slash.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.indusvision2050.org").replace(/\/+$/, "");

export const WHATSAPP_NUMBER = "923468204081";
export const CONTACT_EMAIL = "partner@indusvision2050.org";

// The film in the hero
export const HERO_VIDEO = "/video/indus-vision-2050.mp4";
// Without size or extension, see components/Picture.tsx
export const HERO_VIDEO_POSTER = "/video/indus-vision-2050-poster";

export function whatsAppUrl(message?: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
}
