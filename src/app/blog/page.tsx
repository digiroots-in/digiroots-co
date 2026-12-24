import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = pageMetadata({ title: "Blog — Digital Marketing Tips for Local Businesses | Digiroots", description: "Digital marketing, website and social media insights for local businesses in Kolhapur & Pune, from the Digiroots studio.", path: "/blog" });

export default function BlogPage() {
  return (
    <div id="top" className="min-h-screen bg-white text-black">
      <Navbar />

      <main>
        <section className="w-full px-[20px] md:px-[30px] pt-[140px] xl:pt-[194px] pb-[147px] flex flex-col gap-20">
          <div className="px-[20px] md:px-[30px] max-w-[1296px] w-full mx-auto flex flex-col gap-4">
            <p className="text-[14px] font-semibold leading-[23.8px] tracking-[-0.5px] uppercase text-[#08330d]">
              [ LATEST ARTICLES ]
            </p>
            <h1 className="font-display text-[194px] xl:text-[250px] leading-[0.95] tracking-[-2px] uppercase text-black m-0">
              LATEST ARTICLES
            </h1>
          </div>
          <div className="px-[20px] md:px-[30px] max-w-[1296px] w-full mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">
            {[
              {
                title: "WHY BRAND CONSISTENCY DRIVES GROWTH",
                date: "JANUARY 2026",
                desc: "A consistent visual identity builds trust and recognition across every touchpoint.",
              },
              {
                title: "HIGH-SPEED WEB DESIGN FOR CONVERSION",
                date: "DECEMBER 2025",
                desc: "Fast-loading Next.js platforms reduce bounce and increase leads.",
              },
              {
                title: "SOCIAL MEDIA STRATEGY THAT SCALES",
                date: "NOVEMBER 2025",
                desc: "Scroll-stopping creative systems that turn attention into revenue.",
              },
            ].map((article) => (
              <article key={article.title} className="flex flex-col gap-4 h-[183px] lg:h-auto">
                <div className="relative h-[128px] md:h-[183px] overflow-hidden bg-[#f2f7f2] rounded-none mb-4" />
                <span className="text-[16px] font-normal tracking-[-0.5px] uppercase text-[#2f332f]">
                  {article.date}
                </span>
                <h3 className="font-display text-[40px] md:text-[28px] leading-[1.1] tracking-[-0.5px] uppercase text-black m-0">
                  {article.title}
                </h3>
                <p className="text-[16px] font-normal leading-[27.2px] tracking-[-0.5px] uppercase text-[#2f332f]">
                  {article.desc}
                </p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
