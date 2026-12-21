import { Navbar } from "@/components/Navbar";
import Link from "next/link";
import { Footer } from "@/components/Footer";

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
              ARTICLE TITLE
            </h1>
            <p className="text-[20px] font-medium leading-[34px] tracking-[-0.5px] uppercase text-black max-w-[720px] mb-12">
              PLACEHOLDER ARTICLE CONTENT FOR BLOG DETAIL PAGE.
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
