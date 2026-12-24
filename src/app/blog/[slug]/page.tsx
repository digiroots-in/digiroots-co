import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import Link from "next/link";
import { Footer } from "@/components/Footer";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return {
    title: "Article — Digiroots | Blog",
    description: "Read the latest Digiroots article on web design, branding, and digital marketing.",
    alternates: { canonical: `https://digiroots.co/blog/${slug}` },
    // TODO: remove noindex once real per-post content replaces this placeholder template.
    robots: { index: false, follow: true },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  await params;
  return (
    <div id="top" className="min-h-screen bg-white text-black">
      <Navbar />

      <main>
        <section className="w-full px-[20px] md:px-[30px] pt-[140px] pb-[147px]">
          <div className="max-w-[1296px] mx-auto">
            <span className="text-[14px] font-normal tracking-[-0.5px] uppercase text-[#2f332f] mb-4 inline-block">
              JANUARY 2026
            </span>
            <h1 className="font-display text-[92px] leading-[0.95] tracking-[-2px] uppercase text-black mb-8">
              Why Brand Consistency Drives Growth
            </h1>
            <p className="text-[20px] font-medium leading-[34px] tracking-[-0.5px] uppercase text-black max-w-[720px] mb-12">
              A consistent visual identity builds trust and recognition across every customer touchpoint, turning attention into long-term loyalty.
            </p>
            <Link
              href="/blog"
              className="text-[16px] font-medium tracking-[-0.4px] uppercase text-[#2f332f] hover:text-[#08330d] transition-colors"
            >
              ← BACK TO ARTICLES
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
