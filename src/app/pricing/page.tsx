import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = pageMetadata({ title: "Pricing — Website & Digital Marketing Packages, Kolhapur", description: "Digiroots pricing for website development, social media and branding packages in Kolhapur & Pune. Transparent plans, custom quotes.", path: "/pricing" });

export default function PricingPage() {
  return (
    <div id="top" className="min-h-screen bg-white text-black">
      <Navbar />

      <main>
        <section className="w-full px-[20px] md:px-[30px] pt-[140px] xl:pt-[194px] pb-[42px] flex flex-col gap-20">
          <div className="px-[20px] md:px-[30px] max-w-[1296px] w-full mx-auto flex flex-col gap-4">
            <p className="text-[14px] font-semibold leading-[23.8px] tracking-[-0.5px] uppercase text-[#08330d]">
              [ PRICING ]
            </p>
            <h1 className="font-display text-[194px] xl:text-[250px] leading-[0.95] tracking-[-2px] uppercase text-black m-0">
              PRICING
            </h1>
          </div>
          <div className="px-[20px] md:px-[30px] max-w-[1296px] w-full mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">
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
            ].map((plan) => (
              <div
                key={plan.title}
                className="flex flex-col gap-6 p-8 bg-[#f2f7f2] rounded-none border border-transparent"
              >
                <h3 className="font-display text-[48px] leading-[1.1] tracking-[-0.5px] uppercase text-black m-0">
                  {plan.title}
                </h3>
                <p className="text-[20px] font-medium leading-[34px] tracking-[-0.5px] uppercase text-[#08330d]">
                  {plan.price}
                </p>
                <p className="text-[16px] font-normal leading-[27.2px] tracking-[-0.5px] uppercase text-[#2f332f]">
                  {plan.desc}
                </p>
                <a
                  href="/contact"
                  className="w-[190px] h-[52px] bg-[#08330d] text-white px-[22px] inline-flex items-center justify-center gap-[6px] text-[16px] font-medium tracking-[-0.5px] uppercase hover:bg-[#7ae559] hover:text-black transition-colors duration-300"
                >
                  GET STARTED
                </a>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
