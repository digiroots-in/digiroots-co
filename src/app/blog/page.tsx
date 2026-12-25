import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BLOG_POSTS } from "@/data/blog";

export const metadata: Metadata = pageMetadata({ title: "Blog — Digital Marketing Tips for Local Businesses | Digiroots", description: "Digital marketing, website and social media guides for local businesses in Kolhapur & Pune: costs, how to choose an agency, and what actually brings enquiries.", path: "/blog" });

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00+05:30`).toLocaleDateString("en-IN", {
    day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata",
  });
}

export default function BlogPage() {
  const posts = [...BLOG_POSTS].sort((a, b) => b.datePublished.localeCompare(a.datePublished));
  return (
    <div id="top" className="min-h-screen bg-white text-black">
      <Navbar />
      <main id="main">
        <section className="w-full px-[20px] md:px-[30px] pt-[140px] xl:pt-[194px] pb-[147px] flex flex-col gap-20">
          <div className="px-[20px] md:px-[30px] max-w-[1296px] w-full mx-auto flex flex-col gap-4">
            <p className="text-[14px] font-semibold leading-[23.8px] tracking-[-0.5px] uppercase text-[#08330d]">
              [ Latest articles ]
            </p>
            <h1 className="font-display text-[80px] md:text-[160px] xl:text-[250px] leading-[0.95] tracking-[-2px] uppercase text-black m-0">
              Latest articles
            </h1>
            <p className="text-[18px] leading-[30px] max-w-[720px]">
              Straight answers for Kolhapur and Pune business owners: what digital marketing and websites really cost, how to choose an agency, and how local customers actually find you.
            </p>
          </div>
          <div className="px-[20px] md:px-[30px] max-w-[1296px] w-full mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">
            {posts.map((post) => (
              <article key={post.slug} className="flex flex-col gap-4">
                <Link href={`/blog/${post.slug}`} className="group flex flex-col gap-4">
                  <div className="relative h-[128px] md:h-[183px] overflow-hidden bg-[#08330d] mb-4 flex items-end p-6">
                    <span className="font-display text-[36px] leading-none uppercase text-[#7ae559]">{post.category}</span>
                  </div>
                  <span className="text-[14px] font-semibold tracking-[-0.5px] uppercase text-[#2f332f]">
                    {formatDate(post.datePublished)} · {post.category}
                  </span>
                  <h2 className="font-display text-[40px] md:text-[34px] leading-[1.1] tracking-[-0.5px] uppercase text-black m-0 group-hover:underline decoration-[#7ae559] decoration-4 underline-offset-4">
                    {post.title}
                  </h2>
                  <p className="text-[16px] font-normal leading-[27.2px] tracking-[-0.5px] text-[#2f332f]">
                    {post.description}
                  </p>
                  <span className="font-semibold uppercase text-[14px] underline decoration-[#7ae559] decoration-4 underline-offset-4">Read the guide</span>
                </Link>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
