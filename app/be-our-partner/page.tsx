import type { Metadata } from "next";
import { PartnerPage } from "@/components/PartnerPage";
import { contentMap } from "@/lib/content";
import { BRAND_NAME } from "@/lib/site";

const { metaTitle: title, metaDescription: description } = contentMap.en.partner;
const image = "/images/og-indus-vision.jpg";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/be-our-partner/" },
  openGraph: {
    title,
    description,
    url: "/be-our-partner/",
    siteName: BRAND_NAME,
    images: [{ url: image, width: 1200, height: 630, alt: "Young builders in a maker lab" }],
    type: "website"
  },
  twitter: { card: "summary_large_image", title, description, images: [image] }
};

export default function Page() {
  return <PartnerPage />;
}
