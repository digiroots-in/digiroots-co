import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "About Us — Digiroots | Creative Digital Marketing & Web Studio",
  description:
    "Digiroots is a creative digital marketing and web studio building connections that inspire growth. High-speed Next.js platforms, scroll-stopping social systems, and brand identities for conversion, accessibility, and scale.",
};

export default function AboutPage() {
  return (
    <div id="top" className="min-h-screen bg-white text-black">
      <Navbar />

      <main>
        <section className="w-full px-[20px] md:px-[30px] pt-[140px] xl:pt-[194px] pb-[42px] flex flex-col gap-20">
          <div className="px-[20px] md:px-[30px] max-w-[1296px] w-full mx-auto flex flex-col gap-4">
            <p className="text-[14px] font-semibold leading-[23.8px] tracking-[-0.5px] uppercase text-[#08330d]">
              [ ABOUT US ]
            </p>
            <h1 className="font-display text-[194px] xl:text-[250px] leading-[0.95] tracking-[-2px] uppercase text-black m-0">
              ABOUT US
            </h1>
          </div>

          <div className="px-[20px] md:px-[30px] max-w-[1296px] w-full mx-auto flex flex-col gap-8">
            <p className="text-[20px] md:text-[26px] font-semibold leading-[34px] md:leading-[40px] tracking-[-0.5px] uppercase text-black max-w-[920px]">
              DIGIROOTS IS A CREATIVE DIGITAL MARKETING AND WEB STUDIO
              BUILDING CONNECTIONS THAT INSPIRE GROWTH.
            </p>
            <p className="text-[16px] md:text-[20px] font-normal leading-[27.2px] tracking-[-0.5px] uppercase text-[#2f332f] max-w-[720px]">
              WE BLEND CREATIVITY, STRATEGY, AND TECHNOLOGY TO HELP BRANDS
              GROW ONLINE. FROM HIGH-SPEED NEXT.JS PLATFORMS TO SCROLL
              STOPPING SOCIAL SYSTEMS, WE DESIGN FOR CONVERSION,
              ACCESSIBILITY, AND SCALE.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
