import type { Metadata } from "next";
import { GradientTransition } from "@/components/GradientTransition";
import { TONES } from "@/components/tones";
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
    <div id="top" className="min-h-screen bg-paper text-ink">
      <Navbar />
      <main id="main">
        <section className="page-shell w-full page-top section-y flex flex-col gap-12 md:gap-16">
          {/* Hero spans the container: heading/intro left, start-here
              rail right, so the right side is not empty. */}
          <div className="page-container grid lg:grid-cols-[minmax(0,1fr)_360px] gap-8 lg:gap-12 lg:items-center">
            <div className="flex flex-col gap-4">
              <p className="text-[14px] font-semibold leading-[23.8px] tracking-[-0.5px] uppercase text-pine-800">
                [ The Digiroots journal ]
              </p>
              <h1 className="font-display text-[52px] md:text-[76px] xl:text-[92px] leading-[0.95] max-w-[900px] tracking-[-1px] uppercase text-ink m-0">
                Guides for local businesses
              </h1>
              <p className="text-[18px] leading-[30px] max-w-[760px]">
                Straight answers for Kolhapur and Pune business owners: what digital marketing and websites really cost, how to choose an agency, and how local customers actually find you.
              </p>
            </div>
            <aside className="bg-pine-900 text-paper p-7 md:p-8" data-cursor-theme="dark">
              <p className="text-[14px] font-semibold leading-[23.8px] tracking-[-0.5px] uppercase text-lime-500 mb-3">
                [ Start here ]
              </p>
              <p className="text-[16px] leading-[26px] mb-6">
                Comparing quotes? Start with what digital marketing and websites actually cost in Kolhapur.
              </p>
              <div className="flex flex-col gap-3">
                <Link href="/blog/digital-marketing-cost-kolhapur" className="btn btn-lime w-full">Digital marketing cost guide</Link>
                <Link href="/contact" className="btn btn-outline-light w-full">Talk to us</Link>
              </div>
            </aside>
          </div>
          <div className="page-container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
            {posts.map((post) => (
              <article key={post.slug} className="flex h-full flex-col">
                <Link href={`/blog/${post.slug}`} className="group flex h-full flex-1 flex-col gap-4">
                  <span className="relative block aspect-[1200/630] overflow-hidden bg-pine-900 mb-2">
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
                  <span className="block text-[14px] font-semibold leading-[22px] tracking-[-0.5px] uppercase text-pine-950">
                    {formatDate(post.datePublished)} · {post.category}
                  </span>
                  <h2 className="display-4 text-ink m-0 line-clamp-3 group-hover:underline decoration-lime-500 decoration-4 underline-offset-4">
                    {post.title}
                  </h2>
                  <p className="text-[16px] font-normal leading-[27.2px] tracking-[-0.5px] text-pine-950 line-clamp-3">
                    {post.description}
                  </p>
                  <span className="mt-auto pt-2 font-semibold uppercase text-[14px] underline decoration-lime-500 decoration-4 underline-offset-4">Read the guide</span>
                </Link>
              </article>
            ))}
          </div>
        </section>
      </main>
      <GradientTransition from={TONES.paper} to={TONES.ink} glow={TONES.sage300} />
      <Footer />
    </div>
  );
}
