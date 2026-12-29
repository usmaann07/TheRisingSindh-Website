import React from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { TheTurnSection } from "@/components/TheTurnSection";
import { ProblemStrip } from "@/components/ProblemStrip";
import { FourEngines } from "@/components/FourEngines";
import { SMEEnterpriseSection } from "@/components/SMEEnterpriseSection";
import { TheProofSection } from "@/components/TheProofSection";
import { GlobalBridgeSection } from "@/components/GlobalBridgeSection";
import { TheMovementSection } from "@/components/TheMovementSection";
import { SehwanCampusSection } from "@/components/SehwanCampusSection";
import { InnovationLabSection } from "@/components/InnovationLabSection";
import { EveningAcademySection } from "@/components/EveningAcademySection";
import { JoinUsDoors } from "@/components/JoinUsDoors";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ActionModalProvider } from "@/components/ActionModalProvider";
import { CustomCursor } from "@/components/CustomCursor";
import { ScrollReveal } from "@/components/ScrollReveal";

export default function Home() {
  return (
    <div className="site-background relative min-h-screen text-stone-900">
      <Navbar />
      <ActionModalProvider>
        <main>
          <HeroSection />
          <TheTurnSection />
          <ProblemStrip />
          <FourEngines />
          {/* Same order as the navbar: What We Do, Our Story, Sehwan Hub, The Road Ahead */}
          <SMEEnterpriseSection />
          <InnovationLabSection />
          <EveningAcademySection />
          <GlobalBridgeSection />
          <TheProofSection />
          <SehwanCampusSection />
          <TheMovementSection />
          <JoinUsDoors />
        </main>
      </ActionModalProvider>
      <Footer />
      <WhatsAppButton />
      <CustomCursor />
      <ScrollReveal />
    </div>
  );
}
