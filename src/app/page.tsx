import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { BE3ManifestoSection } from "@/components/BE3ManifestoSection";
import { CompaniesSection } from "@/components/CompaniesSection";
import { BE3LabsSection } from "@/components/BE3LabsSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <HeroSection />
      <BE3ManifestoSection />
      <CompaniesSection />
      <BE3LabsSection />
      <Footer />
    </main>
  );
}
