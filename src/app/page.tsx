import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import ContactFooter from "@/components/ContactFooter";

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-50">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <ContactFooter />
    </main>
  );
}
