import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SERVICES_RIBBON } from "@/data/digiroots";
import { FeatureRibbonCards } from "@/components/framer/FeatureRibbonCards";

export const metadata: Metadata = pageMetadata({ title: "Digital Marketing Services in Kolhapur — Web, Social Media, Branding", description: "Digiroots services in Kolhapur & Pune: website development, social media management & reels, graphic design, branding, Meta Ads and AI solutions.", path: "/service" });

export default function ServicePage() {
  return (
    <div id="top" className="min-h-screen bg-white text-black">
      <Navbar />

      <main>
        <section className="w-full px-[20px] md:px-[30px] pt-[140px] xl:pt-[194px] pb-[42px] flex flex-col gap-20">
          <div className="px-[20px] md:px-[30px] max-w-[1296px] w-full mx-auto flex flex-col gap-4">
            <p className="text-[14px] font-semibold leading-[23.8px] tracking-[-0.5px] uppercase text-[#08330d]">
              [ SERVICES ]
            </p>
            <h1 className="font-display text-[194px] xl:text-[250px] leading-[0.95] tracking-[-2px] uppercase text-black m-0">
              OUR SERVICES
            </h1>
          </div>

          <div className="px-[20px] md:px-[30px] max-w-[1296px] w-full mx-auto flex flex-col gap-10">
            <FeatureRibbonCards items={SERVICES_RIBBON} />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
