import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ClientExperienceSection } from "@/components/sections/ClientExperienceSection";
import { TechStackSection } from "@/components/sections/TechStackSection";
import { HowWeWorkSection } from "@/components/sections/HowWeWorkSection";
import { WhyUsSection } from "@/components/sections/WhyUsSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="w-full bg-[#F2F2F2] pt-16 flex flex-col flex-1">
        <HeroSection />
        <ServicesSection />
        <IndustriesSection />
        <ProjectsSection />
        <ClientExperienceSection />
        <TechStackSection />
        <HowWeWorkSection />
        <WhyUsSection />
        <PricingSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
