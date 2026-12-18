import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BackToTopButton } from "@/components/layout/BackToTopButton";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { HeroSection } from "@/components/sections/HeroSection";
import { MotionShowcaseSection } from "@/components/sections/MotionShowcaseSection";
import { ChallengeSection } from "@/components/sections/ChallengeSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { ArchitectureSection } from "@/components/sections/ArchitectureSection";
import { TrustControlSection } from "@/components/sections/TrustControlSection";
import { TechnologyIntegrationsSection } from "@/components/sections/TechnologyIntegrationsSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="w-full bg-canvas pt-[80px] flex flex-col flex-1 overflow-x-clip">
        <div className="section-divider" aria-hidden="true" />
        <HeroSection />
        <div className="section-divider" aria-hidden="true" />
        <MotionShowcaseSection />
        <div className="section-divider" aria-hidden="true" />
        <ChallengeSection />
        <div className="section-divider" aria-hidden="true" />
        <ServicesSection />
        <div className="section-divider" aria-hidden="true" />
        <IndustriesSection />
        <div className="section-divider" aria-hidden="true" />
        <ArchitectureSection />
        <div className="section-divider" aria-hidden="true" />
        <TrustControlSection />
        <div className="section-divider" aria-hidden="true" />
        <TechnologyIntegrationsSection />
        <div className="section-divider" aria-hidden="true" />
        <PricingSection />
        <div className="section-divider" aria-hidden="true" />
        <FaqSection />
        <div className="section-divider" aria-hidden="true" />
        <ContactSection />
      </main>
      <div className="section-divider" aria-hidden="true" />
      <Footer />
      <BackToTopButton />
      <WhatsAppButton />
    </>
  );
}
