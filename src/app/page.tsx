import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { CompaniesSection } from "@/components/CompaniesSection";
import { BE3LabsSection } from "@/components/BE3LabsSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <HeroSection />
      <CompaniesSection />
      <BE3LabsSection />
      <Footer />
    </main>
  );
}
