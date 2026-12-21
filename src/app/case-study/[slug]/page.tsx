import { Navbar } from "@/components/Navbar";
import Link from "next/link";
import { Footer } from "@/components/Footer";

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  await params;
  return (
    <div id="top" className="min-h-screen bg-[#08330d] text-white">
      <Navbar />

      <main>
        <section className="w-full px-[20px] md:px-[30px] pt-[140px] pb-[147px]">
          <div className="max-w-[1296px] mx-auto">
            <span className="text-[14px] font-semibold tracking-[-0.5px] uppercase text-[#7ae559] mb-4 inline-block">
              GROWTH CASE STUDY
            </span>
            <h1 className="font-display text-[92px] leading-[0.95] tracking-[-2px] uppercase text-white mb-8">
              CASE STUDY TITLE
            </h1>
            <p className="text-[20px] font-medium leading-[34px] tracking-[-0.5px] uppercase text-white max-w-[720px] mb-12">
              PLACEHOLDER CASE STUDY CONTENT.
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
