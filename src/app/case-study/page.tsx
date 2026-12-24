import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PORTFOLIO_PROJECTS } from "@/data/digiroots";

export const metadata: Metadata = pageMetadata({ title: "Case Studies — Growth Results | Digiroots", description: "Digiroots case studies: how websites, social media and branding helped brands grow.", path: "/case-study" });

const CASE_STUDIES = [
  {
    slug: "nexora",
    title: "NEXORA",
    metric: "116%",
    subtitle: "FINTECH DASHBOARD REDESIGN",
    desc: "A complete redesign of Nexora's fintech dashboard that increased user activation by 116% and reduced onboarding time by 40%.",
  },
  {
    slug: "fyntra",
    title: "FYNTRA",
    metric: "3X",
    subtitle: "E-COMMERCE PLATFORM MIGRATION",
    desc: "Migrated Fyntra's legacy store to Next.js, delivering a 3X improvement in page load speed and a 25% lift in conversion rate.",
  },
  {
    slug: "trivexa",
    title: "TRIVEXA",
    metric: "250%",
    subtitle: "BRAND IDENTITY & LAUNCH CAMPAIGN",
    desc: "Full brand identity and go-to-market campaign for Trivexa, driving 250% growth in qualified leads within 90 days of launch.",
  },
];

export default function CaseStudyPage() {
  return (
    <div id="top" className="min-h-screen bg-white text-black">
      <Navbar />

      <main>
        <section className="w-full px-[20px] md:px-[30px] pt-[140px] xl:pt-[194px] pb-[42px] bg-[#08330d] text-white">
          <div className="px-[20px] md:px-[30px] max-w-[1296px] w-full mx-auto flex flex-col gap-4">
            <p className="text-[14px] font-semibold leading-[23.8px] tracking-[-0.5px] uppercase text-[#7ae559]">
              [ GROWTH IMPACT SPEED ]
            </p>
            <h1 className="font-display text-[194px] xl:text-[250px] leading-[0.95] tracking-[-2px] uppercase text-white m-0">
              CASE STUDIES
            </h1>
          </div>
        </section>

        <section className="w-full px-[20px] md:px-[30px] pb-[147px]">
          <div className="max-w-[1296px] mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10">
            {CASE_STUDIES.map((cs) => (
              <Link
                key={cs.slug}
                href={`/case-study/${cs.slug}`}
                className="flex flex-col gap-6 bg-[#f2f7f2] p-8 text-black rounded-none border border-transparent"
              >
                <span className="font-display text-[92px] leading-[1] tracking-[-2px] uppercase m-0">
                  {cs.metric}
                </span>
                <h3 className="font-display text-[48px] leading-[1.1] tracking-[-0.5px] uppercase m-0">
                  {cs.title}
                </h3>
                <span className="text-[16px] font-normal tracking-[-0.5px] uppercase text-[#2f332f]">
                  {cs.subtitle}
                </span>
                <p className="text-[16px] font-normal leading-[27.2px] tracking-[-0.5px] uppercase text-[#2f332f]">
                  {cs.desc}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
