import type { Metadata } from "next";
import { GradientTransition } from "@/components/GradientTransition";
import { TONES } from "@/components/tones";
import { pageMetadata } from "@/lib/seo";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import Link from "next/link";

export const metadata: Metadata = pageMetadata({ title: "About Digiroots — Digital Marketing & Web Studio, Kolhapur", description: "Digiroots was started at the end of 2026 by Ayush Kumbhar and Aryan Bhopale, two BTech final-year students solving business problems with modern tech, AI and a creative approach.", path: "/about" });

export default function AboutPage() {
  return (
    <div id="top" className="min-h-screen bg-paper text-ink">
      <Navbar />

      <main>
        <section className="page-shell w-full page-top section-y flex flex-col gap-12 md:gap-16">
          <div className="page-container flex flex-col gap-4">
            <p className="text-[14px] font-semibold leading-[23.8px] tracking-[-0.5px] uppercase text-pine-800">
              [ WHO WE ARE ]
            </p>
            <h1 className="display-1 text-ink m-0">
              ABOUT US
            </h1>
          </div>

          <div className="page-container grid lg:grid-cols-[minmax(0,1fr)_420px] gap-10 lg:gap-16 items-start">
            <div className="flex flex-col gap-8">
              <p className="text-[20px] md:text-[26px] font-semibold leading-[34px] md:leading-[40px] tracking-[-0.5px] uppercase text-pine-800 max-w-[920px] border-l-4 border-lime-500 pl-6">
                Two BTech final-year students. One agency started at the end
                of 2026. Zero interest in doing things the old way.
              </p>
              <h2 className="display-3 text-ink m-0">OUR STORY</h2>
              <p className="text-[16px] md:text-[20px] font-normal leading-[30px] md:leading-[34px] tracking-[-0.5px] text-pine-950 max-w-[720px] m-0">
                Digiroots was started by <strong>Ayush Kumbhar</strong> and{" "}
                <strong>Aryan Bhopale</strong> — two BTech final-year students
                who decided to build the agency they wished local brands
                could hire. While older companies were still selling the same
                packages the same way, we started Digiroots at the end of
                2026 to compete on something else: solving real business
                problems with modern tech, AI and a creative approach.
              </p>
              <p className="text-[16px] md:text-[20px] font-normal leading-[30px] md:leading-[34px] tracking-[-0.5px] text-pine-950 max-w-[720px] m-0">
                That means websites, social media, branding and ads built as
                one system — designed to help brands scale, improve sales and
                get leads, not just look good in a feed. Young team, modern
                tools, direct communication: you talk to the people doing the
                work, and the work is measured by what it brings your
                business.
              </p>
              <div className="grid sm:grid-cols-2 gap-4 max-w-[720px]">
                <div className="bg-mint-100 border-t-4 border-lime-500 p-6 flex flex-col gap-1">
                  <p className="display-4 text-ink m-0">AYUSH KUMBHAR</p>
                  <p className="text-[13px] font-semibold uppercase tracking-[-0.3px] text-pine-800 m-0">
                    Co-founder · BTech final year
                  </p>
                </div>
                <div className="bg-mint-50 border-t-4 border-sage-300 p-6 flex flex-col gap-1">
                  <p className="display-4 text-ink m-0">ARYAN BHOPALE</p>
                  <p className="text-[13px] font-semibold uppercase tracking-[-0.3px] text-pine-800 m-0">
                    Co-founder · BTech final year
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="pill">Websites</span>
                <span className="pill pill-sage">Social Media</span>
                <span className="pill pill-soft">Branding</span>
                <span className="pill">Meta Ads</span>
                <span className="pill pill-sage">AI-first</span>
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

      <GradientTransition from={TONES.paper} to={TONES.ink} glow={TONES.sage300} />
      <Footer />
    </div>
  );
}
