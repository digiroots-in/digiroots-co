import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SERVICES_RIBBON } from "@/data/digiroots";
import { FeatureRibbonCards } from "@/components/framer/FeatureRibbonCards";
import Link from "next/link";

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

          <nav aria-label="Services by city" className="px-[20px] md:px-[30px] max-w-[1296px] w-full mx-auto pb-[96px]">
            <h2 className="font-display text-[44px] uppercase mb-6">Services in Kolhapur &amp; Pune</h2>
            <ul className="grid md:grid-cols-2 gap-4">
              {[
                ["Digital marketing agency in Kolhapur", "/digital-marketing-agency-kolhapur"],
                ["Website development in Kolhapur", "/website-development-kolhapur"],
                ["Social media marketing in Kolhapur", "/social-media-marketing-kolhapur"],
                ["Digital marketing agency in Pune", "/digital-marketing-agency-pune"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="block border-2 border-black px-6 py-5 font-semibold uppercase text-[15px] hover:bg-[#7ae559]">
                    {label} ↗
                  </Link>
                </li>
              ))}
            </ul>
            <p className="text-[16px] leading-[27px] mt-8 max-w-[760px]">
              Not sure what your business needs first? Read our guides on{" "}
              <Link href="/blog/digital-marketing-cost-kolhapur" className="font-semibold underline decoration-[#7ae559] decoration-4 underline-offset-4">digital marketing cost in Kolhapur</Link>
              {" "}and{" "}
              <Link href="/blog/website-cost-kolhapur" className="font-semibold underline decoration-[#7ae559] decoration-4 underline-offset-4">website cost in Kolhapur</Link>,
              or <Link href="/contact" className="font-semibold underline decoration-[#7ae559] decoration-4 underline-offset-4">talk to us</Link> for an exact quote.
            </p>
          </nav>
        </section>
      </main>

      <Footer />
    </div>
  );
}
