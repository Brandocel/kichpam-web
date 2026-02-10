import { Hero } from "@/components/sections/hero/Hero";
import { HeroHeader } from "@/components/layout/header/HeroHeader";
import { PackagesSection } from "@/components/sections/packages/PackagesSection";
import { AboutKichpamSection } from "@/components/sections/about/AboutKichpamSection";
import { ExperiencesSection } from "@/components/sections/experiences/ExperiencesSection";
import { NatureSection } from "@/components/sections/nature/NatureSection";
import { Footer } from "@/components/layout/footer/Footer";

export default function Home() {
  return (
    <main>
      <HeroHeader />
      <Hero />
      <PackagesSection />
      <AboutKichpamSection />
      <ExperiencesSection />
      <NatureSection />
      <Footer />
    </main>
  );
}
