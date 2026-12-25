import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BLOG_POSTS, blogCoverPath } from "@/data/blog";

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
        <section className="page-shell w-full pt-[112px] md:pt-[124px] pb-[56px] flex flex-col gap-10">
          {/* Hero spans the container: heading/intro left, start-here
              rail right, so the right side is not empty. */}
          <div className="page-container grid lg:grid-cols-[minmax(0,1fr)_360px] gap-8 lg:gap-12 lg:items-center">
            <div className="flex flex-col gap-4">
              <p className="text-[14px] font-semibold leading-[23.8px] tracking-[-0.5px] uppercase text-[#08330d]">
                [ Latest articles ]
              </p>
              <h1 className="font-display text-[56px] md:text-[84px] xl:text-[104px] leading-[0.95] max-w-[900px] tracking-[-2px] uppercase text-black m-0">
                Guides for local businesses
              </h1>
              <p className="text-[18px] leading-[30px] max-w-[760px]">
                Straight answers for Kolhapur and Pune business owners: what digital marketing and websites really cost, how to choose an agency, and how local customers actually find you.
              </p>
            </div>
            <aside className="bg-[#08330d] text-white p-7">
              <p className="text-[14px] font-semibold leading-[23.8px] tracking-[-0.5px] uppercase text-[#7ae559] mb-3">
                [ Start here ]
              </p>
              <p className="text-[16px] leading-[26px] mb-6">
                Comparing quotes? Start with what digital marketing and websites actually cost in Kolhapur.
              </p>
              <div className="flex flex-col gap-3">
                <Link href="/blog/digital-marketing-cost-kolhapur" className="bg-[#7ae559] text-[#08330d] px-6 h-[48px] inline-flex items-center justify-center font-semibold uppercase text-[15px] hover:bg-white">Digital marketing cost guide</Link>
                <Link href="/contact" className="border-2 border-white px-6 h-[48px] inline-flex items-center justify-center font-semibold uppercase text-[15px] hover:bg-white hover:text-[#08330d]">Talk to us</Link>
              </div>
            </aside>
          </div>
          <div className="page-container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
            {posts.map((post) => (
              <article key={post.slug} className="flex h-full flex-col">
                <Link href={`/blog/${post.slug}`} className="group flex h-full flex-1 flex-col gap-4">
                  <span className="relative block aspect-[1200/630] overflow-hidden bg-[#08330d] mb-2">
                    <Image
                      src={blogCoverPath(post.slug)}
                      alt={post.coverAlt}
                      width={1200}
                      height={630}
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </span>
                  <span className="block min-h-[44px] text-[14px] font-semibold leading-[22px] tracking-[-0.5px] uppercase text-[#2f332f]">
                    {formatDate(post.datePublished)} · {post.category}
                  </span>
                  <h2 className="font-display text-[36px] md:text-[32px] leading-[1.05] tracking-[-0.5px] uppercase text-black m-0 min-h-[101px] line-clamp-3 group-hover:underline decoration-[#7ae559] decoration-4 underline-offset-4">
                    {post.title}
                  </h2>
                  <p className="text-[16px] font-normal leading-[27.2px] tracking-[-0.5px] text-[#2f332f] min-h-[82px] line-clamp-3">
                    {post.description}
                  </p>
                  <span className="mt-auto pt-2 font-semibold uppercase text-[14px] underline decoration-[#7ae559] decoration-4 underline-offset-4">Read the guide</span>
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
