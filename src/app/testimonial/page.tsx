import type { Metadata } from "next";
import { GradientTransition } from "@/components/GradientTransition";
import { TONES } from "@/components/tones";
import { pageMetadata } from "@/lib/seo";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import Link from "next/link";
import { TESTIMONIALS } from "@/data/digiroots";

export const metadata: Metadata = pageMetadata({ title: "Client Testimonials — Digiroots, Kolhapur", description: "What Digiroots clients in Kolhapur & Pune say about our website, social media and branding work.", path: "/testimonial" });

export default function TestimonialPage() {
  return (
    <div id="top" className="min-h-screen bg-paper text-ink">
      <Navbar />

      <main>
        <section className="page-shell w-full page-top section-y flex flex-col gap-12 md:gap-16">
          <div className="page-container flex flex-col gap-4">
            <p className="text-[14px] font-semibold leading-[23.8px] tracking-[-0.5px] uppercase text-pine-800">
              [ CLIENT WORDS ]
            </p>
            <h1 className="display-1 text-ink m-0">
              WHAT CLIENTS SAY
            </h1>
          </div>
          <div className="page-container grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {TESTIMONIALS.map((t) => (
              <div key={t.author} className="flex flex-col gap-4 bg-mint-50 border-t-4 border-sage-300 p-6 md:p-8">
                <p className="text-[20px] font-medium leading-[34px] tracking-[-0.5px] uppercase text-ink">
                  “{t.quote}”
                </p>
                <div className="flex items-center gap-3 text-[14px] leading-[23.8px] tracking-[-0.5px] uppercase">
                  <span className="font-semibold text-pine-800">{t.author}</span>
                  <span className="text-pine-950">/ {t.role}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="page-container bg-pine-900 text-paper p-8 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6" data-cursor-theme="dark">
            <p className="display-3 leading-[1.05] m-0">WANT RESULTS LIKE THESE?</p>
            <Link href="/contact" className="btn btn-lime shrink-0">START A PROJECT →</Link>
          </div>
        </section>
      </main>

      <GradientTransition from={TONES.paper} to={TONES.ink} glow={TONES.sage300} />
      <Footer />
    </div>
  );
}
