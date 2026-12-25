"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BLOG_POSTS, blogCoverPath } from "@/data/blog";
import { motion, useReducedMotion } from "motion/react";
import { Reveal } from "@/components/framer/Reveal";

const LOCAL_PAGES = [
  { label: "Digital marketing agency in Kolhapur", href: "/digital-marketing-agency-kolhapur" },
  { label: "Website development in Kolhapur", href: "/website-development-kolhapur" },
  { label: "Social media marketing in Kolhapur", href: "/social-media-marketing-kolhapur" },
  { label: "Digital marketing agency in Pune", href: "/digital-marketing-agency-pune" },
];

/** Local landing links + latest guides: internal linking with real covers. */
export function LocalGuidesSection() {
  const reduce = useReducedMotion();
  const posts = [...BLOG_POSTS].sort((a, b) => b.datePublished.localeCompare(a.datePublished)).slice(0, 3);
  return (
    <section className="page-shell w-full bg-mint-100 section-y">
      <div className="page-container flex flex-col gap-8 md:gap-10">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8 lg:gap-12">
          <Reveal className="flex min-w-0 flex-col gap-3">
            <p className="m-0 text-[13px] md:text-[14px] font-semibold leading-[22px] md:leading-[23.8px] tracking-[-0.5px] uppercase text-pine-800">
              [ GUIDES FOR LOCAL BUSINESSES ]
            </p>
            <h2 className="m-0 display-2 text-ink">
              LOCAL GUIDES
            </h2>
            <p className="m-0 text-[13px] md:text-[14px] font-semibold leading-[22px] tracking-[-0.5px] uppercase text-pine-950">
              [ STRAIGHT ANSWERS, BEFORE YOU SPEND ]
            </p>
          </Reveal>
          <nav
            aria-label="Services by city"
            className="grid w-full shrink-0 grid-cols-1 gap-2 sm:grid-cols-2 lg:w-[440px] lg:grid-cols-1 xl:w-[480px]"
          >
            {LOCAL_PAGES.map((page) => (
              <Link
                key={page.href}
                href={page.href}
                className="group inline-flex items-center justify-between gap-6 bg-paper border border-ink/[0.08] px-4 py-3 text-[14px] font-semibold tracking-[-0.3px] text-ink hover:border-lime-500 hover:bg-mint-50 transition-colors"
              >
                {page.label}
                <ArrowUpRight className="h-4 w-4 shrink-0 text-pine-800 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </Link>
            ))}
          </nav>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {posts.map((post) => (
            <motion.article
              key={post.slug}
              initial={false}
              whileHover={reduce ? undefined : { y: -6 }}
              className="h-full bg-paper border-t-4 border-leaf-600 hover:shadow-[0_24px_44px_-24px_rgba(13,69,31,0.4)] transition-shadow duration-300"
            >
              <Link href={`/blog/${post.slug}`} className="group flex flex-col h-full">
                <span className="relative block aspect-[1200/630] overflow-hidden bg-pine-800">
                  <Image
                    src={blogCoverPath(post.slug)}
                    alt={post.coverAlt}
                    width={1200}
                    height={630}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </span>
                <span className="flex flex-col gap-3 p-6 grow">
                  <span className="block min-h-[18px] text-[12px] font-bold uppercase tracking-[0.04em] text-pine-800">{post.category}</span>
                  <span className="font-display text-[30px] leading-[1.05] uppercase text-ink min-h-[95px] line-clamp-3 group-hover:underline decoration-lime-500 decoration-4 underline-offset-4">
                    {post.title}
                  </span>
                  <span className="text-[15px] leading-[25px] text-pine-950 min-h-[75px] line-clamp-3">{post.description}</span>
                  <span className="mt-auto pt-2 text-[14px] font-semibold uppercase tracking-[-0.3px] text-pine-800">READ THE GUIDE →</span>
                </span>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
