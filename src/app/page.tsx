import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HireUsForm } from "@/components/HireUsForm";
import { HeroSection } from "@/components/sections/HeroSection";
import { WebProjectsSection } from "@/components/sections/WebProjectsSection";
import { ClientSection } from "@/components/sections/ClientSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { ContentStatementSection } from "@/components/sections/ContentStatementSection";
import { ServicesSection } from "@/components/sections/ServicesSection";

export const metadata: Metadata = pageMetadata({ title: "Digiroots — Digital Marketing Agency in Kolhapur & Pune", description: "Digiroots is a digital marketing agency in Kolhapur & Pune helping local brands grow with website development, social media marketing, branding, reels and Meta Ads.", path: "/" });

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
