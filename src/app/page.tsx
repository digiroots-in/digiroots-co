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
import { GradientTransition } from "@/components/GradientTransition";
import { TONES } from "@/components/tones";

export const metadata: Metadata = pageMetadata({ title: "Digiroots — Digital Marketing Agency in Kolhapur & Pune", description: "Digiroots is a digital marketing agency in Kolhapur & Pune helping local brands grow with website development, social media marketing, branding, reels and Meta Ads.", path: "/" });

export default function HomePage() {
  return (
    <div id="top" className="min-h-screen bg-paper text-ink">
      <Navbar />

      <main id="main">
        <HeroSection />
        <WebProjectsSection />
        <GradientTransition from={TONES.paper} to={TONES.mint100} />
        <ClientSection />
        <GradientTransition from={TONES.mint100} to={TONES.paper} />
        <TestimonialsSection />
        <GradientTransition from={TONES.paper} to={TONES.pine900} glow={TONES.lime500} />
        <ContentStatementSection />
        <GradientTransition from={TONES.pine900} to={TONES.mint50} glow={TONES.lime500} />
        <ServicesSection />
        <GradientTransition from={TONES.mint50} to={TONES.mint100} />
        <LocalGuidesSection />
        <GradientTransition from={TONES.mint100} to={TONES.paper} />
        <HomeFaqSection />
        <GradientTransition from={TONES.paper} to={TONES.pine950} glow={TONES.lime500} />
        <LazyHireUsForm />
        <GradientTransition from={TONES.pine950} to={TONES.ink} glow={TONES.leaf600} />
      </main>

      <Footer />
      <FaqSchema faqs={HOME_FAQS} />
    </div>
  );
}
