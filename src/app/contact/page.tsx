import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HireUsForm } from "@/components/HireUsForm";
import { GradientTransition } from "@/components/GradientTransition";
import { TONES } from "@/components/tones";

export const metadata: Metadata = pageMetadata({ title: "Contact Digiroots — Digital Marketing Agency, Kolhapur", description: "Hire Digiroots in Kolhapur & Pune for website development, social media marketing and branding. Email hello@digiroots.co — replies within 24 hours.", path: "/contact" });

export default function ContactPage() {
  return (
    <div id="top" className="min-h-screen bg-paper text-ink">
      <Navbar />

      <main>
        <section className="w-full page-top flex flex-col gap-4">
          <div className="page-shell"><div className="page-container flex flex-col gap-4">
            <h1 className="display-1 text-ink m-0">
              TALK TO US
            </h1>
          </div>
          </div>
          <GradientTransition from={TONES.paper} to={TONES.pine950} glow={TONES.lime500} />
          <HireUsForm hideHeader />
        </section>
      </main>

      <GradientTransition from={TONES.pine950} to={TONES.ink} glow={TONES.leaf600} />
      <Footer />
    </div>
  );
}
