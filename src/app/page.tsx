import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LazyHireUsForm } from "@/components/LazyBelowFold";
import { HeroSection } from "@/components/sections/HeroSection";
import { WebProjectsSection } from "@/components/sections/WebProjectsSection";
import { ClientSection } from "@/components/sections/ClientSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { ContentStatementSection } from "@/components/sections/ContentStatementSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { LocalGuidesSection } from "@/components/sections/LocalGuidesSection";
import { HomeFaqSection, HOME_FAQS } from "@/components/sections/HomeFaqSection";
import { FaqSchema } from "@/components/StructuredData";

export const metadata: Metadata = pageMetadata({ title: "Digiroots — Digital Marketing Agency in Kolhapur & Pune", description: "Digiroots is a digital marketing agency in Kolhapur & Pune helping local brands grow with website development, social media marketing, branding, reels and Meta Ads.", path: "/" });

export default function HomePage() {
  return (
    <div id="top" className="min-h-screen bg-white text-black">
      <Navbar />

      <main id="main">
        <HeroSection />
        <WebProjectsSection />
        <ClientSection />
        <TestimonialsSection />
        <ContentStatementSection />
        <ServicesSection />
        <LocalGuidesSection />
        <HomeFaqSection />
        <LazyHireUsForm />
      </main>

      <Footer />
      <FaqSchema faqs={HOME_FAQS} />
    </div>
  );
}
