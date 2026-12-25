import type { Metadata } from "next";
import { GradientTransition } from "@/components/GradientTransition";
import { TONES } from "@/components/tones";
import { pageMetadata } from "@/lib/seo";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = pageMetadata({ title: "Pricing — Website & Digital Marketing Packages, Kolhapur", description: "Digiroots pricing for website development, social media and branding packages in Kolhapur & Pune. Transparent plans, custom quotes.", path: "/pricing" });

export default function PricingPage() {
  return (
    <div id="top" className="min-h-screen bg-paper text-ink">
      <Navbar />

      <main>
        <section className="page-shell w-full page-top section-y flex flex-col gap-12 md:gap-16">
          <div className="page-container flex flex-col gap-4">
            <p className="text-[14px] font-semibold leading-[23.8px] tracking-[-0.5px] uppercase text-pine-800">
              [ PLANS & PACKAGES ]
            </p>
            <h1 className="display-1 text-ink m-0">
              PRICING
            </h1>
          </div>
          <div className="page-container grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {[
              {
                title: "WEB DESIGN & DEVELOPMENT",
                price: "STARTING AT ₹75,000",
                desc: "HIGH-SPEED NEXT.JS & REACT PLATFORMS ENGINEERED FOR CONVERSION, ACCESSIBILITY, AND SCALE.",
              },
              {
                title: "SOCIAL MEDIA & CREATIVES",
                price: "STARTING AT ₹25,000",
                desc: "SCROLL-STOPPING GRAPHIC DESIGN, REELS PRODUCTION, AND INSTAGRAM BRAND SYSTEMS.",
              },
              {
                title: "BRANDING & GROWTH",
                price: "STARTING AT ₹50,000",
                desc: "FULL-FUNNEL PERFORMANCE CAMPAIGNS, SEO, AND VISUAL IDENTITIES.",
              },
            ].map((plan, i) => (
              <div
                key={plan.title}
                className={`flex flex-col gap-6 p-8 rounded-none border-t-4 transition-colors ${i === 1 ? "bg-pine-900 text-paper border-lime-500" : "bg-mint-50 border-sage-300 hover:border-lime-500"}`} data-cursor-theme={i === 1 ? "dark" : undefined}
              >
                <h3 className={`display-3 m-0 ${i === 1 ? "text-paper" : "text-ink"}`}>
                  {plan.title}
                </h3>
                <p className={`text-[20px] font-medium leading-[34px] tracking-[-0.5px] uppercase ${i === 1 ? "text-lime-500" : "text-pine-800"}`}>
                  {plan.price}
                </p>
                <p className={`text-[16px] font-normal leading-[27.2px] tracking-[-0.5px] uppercase ${i === 1 ? "text-mint-100" : "text-pine-950"}`}>
                  {plan.desc}
                </p>
                <a
                  href="/contact"
                  className="btn btn-primary w-[190px] h-[52px] text-[16px] mt-auto"
                >
                  GET STARTED
                </a>
              </div>
            ))}
          </div>
        </section>
      </main>

      <GradientTransition from={TONES.paper} to={TONES.ink} glow={TONES.sage300} />
      <Footer />
    </div>
  );
}
