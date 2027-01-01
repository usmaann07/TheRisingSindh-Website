import type { Metadata } from "next";
import { CalendarDays, Clock, MapPin, MonitorPlay } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CustomCursor } from "@/components/CustomCursor";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SectionHeader } from "@/components/SectionHeader";
import { RegistrationForm } from "@/components/RegistrationForm";
import { BRAND_NAME } from "@/lib/site";
import { REGISTRATION_PATH, registration } from "@/lib/registration";

const title = `${registration.title} | ${BRAND_NAME}`;
const description = "Saturday, 16 January 2027, Mumtaz Mirza Auditorium, Sindh Museum, Hyderabad, and online. Registration is by invitation and approval only.";
const url = `${REGISTRATION_PATH}/`;
const ogImage = "/images/og-indus-vision.jpg";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    siteName: BRAND_NAME,
    images: [{ url: ogImage, width: 1200, height: 630, alt: BRAND_NAME }],
    locale: "en_PK",
    type: "website"
  },
  twitter: { card: "summary_large_image", title, description, images: [ogImage] }
};

const detailIcons = [CalendarDays, Clock, MapPin, MonitorPlay];

export default function RegisterPage() {
  const { slogan, text, details, approval, form } = registration;

  return (
    <div className="site-background relative min-h-screen text-stone-900">
      <Navbar />
      <main>
        <div className="hero-scene ambient relative overflow-hidden text-white">
          <div className="hero-river mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 pt-36 sm:px-6 sm:pt-44 lg:grid-cols-[1.2fr_1fr] lg:gap-16 lg:px-8">
            <div className="min-w-0">
              <h1 className="hero-entrance hero-line font-serif text-4xl font-normal leading-[1.08] tracking-tight sm:text-6xl">{registration.title}</h1>
              <p className="hero-entrance mt-6 font-serif text-xl text-gold-soft [--d:100ms] sm:text-2xl">{slogan}</p>
              <p className="hero-entrance mt-6 max-w-xl text-lg leading-relaxed text-stone-200 [--d:210ms]">{text}</p>
            </div>

            <div className="hero-entrance sand-card-dark p-6 [--d:260ms] sm:p-8">
              <dl className="space-y-5">
                {details.map(({ label, value }, index) => {
                  const Icon = detailIcons[index];
                  return (
                    <div key={label} className="flex items-start gap-4">
                      <Icon aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-gold" />
                      <div>
                        <dt className="text-sm text-stone-300">{label}</dt>
                        <dd className="font-medium">{value}</dd>
                      </div>
                    </div>
                  );
                })}
              </dl>
              <div className="mt-6 border-t border-white/10 pt-6">
                <p className="font-semibold text-gold-soft">{approval.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-stone-300">{approval.text}</p>
              </div>
            </div>
          </div>
        </div>

        <section id="register" className="section-surface section-surface--ivory py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader eyebrow={BRAND_NAME} title={form.title} subtitle={form.text} />
            <RegistrationForm />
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
