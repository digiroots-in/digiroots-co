import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import Link from "next/link";
import { Footer } from "@/components/Footer";

const CASE_STUDIES: Record<string, { title: string; metric: string; subtitle: string; desc: string }> = {
  nexora: {
    title: "NEXORA",
    metric: "116%",
    subtitle: "FINTECH DASHBOARD REDESIGN",
    desc: "A complete redesign of Nexora's fintech dashboard that increased user activation by 116% and reduced onboarding time by 40%. Built with Next.js and deployed on Vercel for enterprise-scale performance.",
  },
  fyntra: {
    title: "FYNTRA",
    metric: "3X",
    subtitle: "E-COMMERCE PLATFORM MIGRATION",
    desc: "Migrated Fyntra's legacy store to Next.js, delivering a 3X improvement in page load speed and a 25% lift in conversion rate across mobile and desktop.",
  },
  trivexa: {
    title: "TRIVEXA",
    metric: "250%",
    subtitle: "BRAND IDENTITY & LAUNCH CAMPAIGN",
    desc: "Full brand identity and go-to-market campaign for Trivexa, driving 250% growth in qualified leads within 90 days of launch.",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cs = CASE_STUDIES[slug];
  if (!cs) {
    return {
      title: "Case Study Not Found — Digiroots",
      description: "The requested case study could not be found.",
    };
  }
  return {
    title: `${cs.title} Case Study — Digiroots | Growth`,
    description: cs.desc,
  };
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cs = CASE_STUDIES[slug];

  if (!cs) {
    return (
      <div id="top" className="min-h-screen bg-[#08330d] text-white">
        <Navbar />
        <main className="flex items-center justify-center min-h-screen">
          <p className="text-[20px] uppercase text-[#7ae559]">CASE STUDY NOT FOUND</p>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div id="top" className="min-h-screen bg-[#08330d] text-white">
      <Navbar />

      <main>
        <section className="w-full px-[20px] md:px-[30px] pt-[140px] pb-[147px]">
          <div className="max-w-[1296px] mx-auto">
            <span className="text-[14px] font-semibold tracking-[-0.5px] uppercase text-[#7ae559] mb-4 inline-block">
              GROWTH CASE STUDY
            </span>
            <span className="font-display text-[92px] leading-[1] tracking-[-2px] uppercase text-white mb-8">
              {cs.metric}
            </span>
            <h1 className="font-display text-[92px] leading-[0.95] tracking-[-2px] uppercase text-white mb-8">
              {cs.title}
            </h1>
            <span className="text-[16px] font-normal tracking-[-0.5px] uppercase text-[#d5ebd3] mb-6 inline-block">
              {cs.subtitle}
            </span>
            <p className="text-[20px] font-medium leading-[34px] tracking-[-0.5px] uppercase text-white max-w-[720px] mb-12">
              {cs.desc}
            </p>
            <Link
              href="/case-study"
              className="text-[16px] font-medium tracking-[-0.4px] uppercase text-[#7ae559] hover:text-white transition-colors"
            >
              ← BACK TO CASE STUDIES
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
