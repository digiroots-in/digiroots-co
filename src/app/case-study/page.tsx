import Link from "next/link";
import { GradientTransition } from "@/components/GradientTransition";
import { TONES } from "@/components/tones";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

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
    <div id="top" className="min-h-screen bg-paper text-ink">
      <Navbar />

      <main>
        <section className="page-shell w-full page-top section-y-sm bg-pine-900 text-paper" data-cursor-theme="dark">
          <div className="page-container flex flex-col gap-4">
            <p className="text-[14px] font-semibold leading-[23.8px] tracking-[-0.5px] uppercase text-lime-500">
              [ GROWTH IMPACT SPEED ]
            </p>
            <h1 className="display-1 text-paper m-0">
              CASE STUDIES
            </h1>
          </div>
        </section>

        <section className="page-shell w-full section-y bg-mint-50">
          <div className="page-container grid grid-cols-1 lg:grid-cols-3 gap-10">
            {CASE_STUDIES.map((cs) => (
              <Link
                key={cs.slug}
                href={`/case-study/${cs.slug}`}
                className="flex flex-col gap-6 bg-paper p-8 text-ink rounded-none border-t-4 border-leaf-600 hover:border-lime-500 transition-colors"
              >
                <span className="display-2 m-0">
                  {cs.metric}
                </span>
                <h3 className="display-3 m-0">
                  {cs.title}
                </h3>
                <span className="text-[16px] font-normal tracking-[-0.5px] uppercase text-pine-950">
                  {cs.subtitle}
                </span>
                <p className="text-[16px] font-normal leading-[27.2px] tracking-[-0.5px] uppercase text-pine-950">
                  {cs.desc}
                </p>
                <span className="mt-auto pt-2 text-[14px] font-semibold uppercase tracking-[-0.3px] text-leaf-600">VIEW PROJECT →</span>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <GradientTransition from={TONES.paper} to={TONES.ink} glow={TONES.sage300} />
      <Footer />
    </div>
  );
}
