import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { TESTIMONIALS } from "@/data/digiroots";

export const metadata: Metadata = pageMetadata({ title: "Client Testimonials — Digiroots, Kolhapur", description: "What Digiroots clients in Kolhapur & Pune say about our website, social media and branding work.", path: "/testimonial" });

export default function TestimonialPage() {
  return (
    <div id="top" className="min-h-screen bg-white text-black">
      <Navbar />

      <main>
        <section className="w-full px-[20px] md:px-[30px] pt-[140px] xl:pt-[194px] pb-[42px] flex flex-col gap-20">
          <div className="px-[20px] md:px-[30px] max-w-[1296px] w-full mx-auto flex flex-col gap-4">
            <p className="text-[14px] font-semibold leading-[23.8px] tracking-[-0.5px] uppercase text-[#08330d]">
              [ TESTIMONIALS ]
            </p>
            <h1 className="font-display text-[194px] xl:text-[250px] leading-[0.95] tracking-[-2px] uppercase text-black m-0">
              WHAT CLIENTS SAY
            </h1>
          </div>
          <div className="px-[20px] md:px-[30px] max-w-[1296px] w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
            {TESTIMONIALS.map((t) => (
              <div key={t.author} className="flex flex-col gap-4 pt-2">
                <p className="text-[20px] font-medium leading-[34px] tracking-[-0.5px] uppercase text-black">
                  “{t.quote}”
                </p>
                <div className="flex items-center gap-3 text-[14px] leading-[23.8px] tracking-[-0.5px] uppercase">
                  <span className="font-semibold text-[#08330d]">{t.author}</span>
                  <span className="text-[#2f332f]">/ {t.role}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
