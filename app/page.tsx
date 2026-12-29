import React from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ChallengeSection } from "@/components/ChallengeSection";
import { ModelSection } from "@/components/ModelSection";
import { ProofSection } from "@/components/ProofSection";
import { VisionSection } from "@/components/VisionSection";
import { PartnersSection } from "@/components/PartnersSection";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CustomCursor } from "@/components/CustomCursor";
import { ScrollReveal } from "@/components/ScrollReveal";

export default function Home() {
  return (
    <div className="site-background relative min-h-screen text-stone-900">
      <Navbar />
      <main>
        <HeroSection />
        <ChallengeSection />
        <ModelSection />
        <ProofSection />
        <VisionSection />
        <PartnersSection />
      </main>
      <Footer />
      <WhatsAppButton />
      <CustomCursor />
      <ScrollReveal />
    </div>
  );
}
