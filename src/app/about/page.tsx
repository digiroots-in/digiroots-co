import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import Link from "next/link";

export const metadata: Metadata = pageMetadata({ title: "About Digiroots — Digital Marketing & Web Studio, Kolhapur", description: "Meet Digiroots, a creative digital marketing and web studio in Kolhapur & Pune building websites, brands and social media systems for local businesses.", path: "/about" });

export default function AboutPage() {
  return (
    <div id="top" className="min-h-screen bg-paper text-ink">
      <Navbar />

      <main>
        <section className="page-shell w-full page-top section-y flex flex-col gap-12 md:gap-16">
          <div className="page-container flex flex-col gap-4">
            <p className="text-[14px] font-semibold leading-[23.8px] tracking-[-0.5px] uppercase text-pine-800">
              [ ABOUT US ]
            </p>
            <h1 className="display-1 text-ink m-0">
              ABOUT US
            </h1>
          </div>

          <div className="page-container grid lg:grid-cols-[minmax(0,1fr)_420px] gap-10 lg:gap-16 items-start">
            <div className="flex flex-col gap-8">
            <p className="text-[20px] md:text-[26px] font-semibold leading-[34px] md:leading-[40px] tracking-[-0.5px] uppercase text-pine-800 max-w-[920px] border-l-4 border-lime-500 pl-6">
              DIGIROOTS IS A CREATIVE DIGITAL MARKETING AND WEB STUDIO
              BUILDING CONNECTIONS THAT INSPIRE GROWTH.
            </p>
            <p className="text-[16px] md:text-[20px] font-normal leading-[27.2px] tracking-[-0.5px] uppercase text-pine-950 max-w-[720px]">
              WE BLEND CREATIVITY, STRATEGY, AND TECHNOLOGY TO HELP BRANDS
              GROW ONLINE. FROM HIGH-SPEED NEXT.JS PLATFORMS TO SCROLL
              STOPPING SOCIAL SYSTEMS, WE DESIGN FOR CONVERSION,
              ACCESSIBILITY, AND SCALE.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="pill">Websites</span>
              <span className="pill pill-sage">Social Media</span>
              <span className="pill pill-soft">Branding</span>
              <span className="pill">Meta Ads</span>
            </div>
            </div>
            <aside className="bg-pine-900 text-paper p-8 flex flex-col gap-5" data-cursor-theme="dark">
              <p className="eyebrow eyebrow-on-dark">[ KOLHAPUR / PUNE / REMOTE ]</p>
              <p className="display-3 leading-[1.05] m-0">CREATIVITY &amp; CONSISTENCY</p>
              <p className="text-[16px] leading-[27px] text-mint-100 m-0">
                Websites, social media, branding and ads for local businesses — hotels, jewellers, institutes, retailers and service providers.
              </p>
              <Link href="/contact" className="btn btn-lime w-fit">START A PROJECT →</Link>
              <Link href="/work" className="btn btn-outline-light w-fit">SEE OUR WORK</Link>
            </aside>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
