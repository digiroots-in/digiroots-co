import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HireUsForm } from "@/components/HireUsForm";
import { HeroSection } from "@/components/sections/HeroSection";
import { WebProjectsSection } from "@/components/sections/WebProjectsSection";
import { ClientSection } from "@/components/sections/ClientSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { ContentStatementSection } from "@/components/sections/ContentStatementSection";
import { ServicesSection } from "@/components/sections/ServicesSection";

export const metadata: Metadata = {
  title: "Digiroots — Creative Digital Marketing & Web Studio",
  description:
    "We blend creativity, strategy, and technology to help brands grow online. Web engineering, brand identity, and performance marketing.",
};

export default function HomePage() {
  return (
    <div id="top" className="min-h-screen bg-white text-black">
      <Navbar />

      <main>
        <HeroSection />
        <WebProjectsSection />
        <ClientSection />
        <TestimonialsSection />
        <ContentStatementSection />
        <ServicesSection />
        <HireUsForm />
      </main>

      <Footer />
    </div>
  );
}
