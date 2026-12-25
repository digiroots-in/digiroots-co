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
    <section className="page-shell w-full bg-[#f2f7f2] pt-10 md:pt-12 pb-10 md:pb-12">
      <div className="page-container flex flex-col gap-8 md:gap-10">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8 lg:gap-12">
          <Reveal className="flex min-w-0 flex-col gap-3">
            <p className="m-0 text-[13px] md:text-[14px] font-semibold leading-[22px] md:leading-[23.8px] tracking-[-0.5px] uppercase text-[#08330d]">
              [ GUIDES FOR LOCAL BUSINESSES ]
            </p>
            <h2 className="m-0 font-display text-[40px] md:text-[48px] xl:text-[92px] leading-[1] tracking-[normal] md:tracking-[-1px] xl:tracking-[-2px] uppercase text-black">
              LOCAL GUIDES
            </h2>
            <p className="m-0 text-[13px] md:text-[14px] font-semibold leading-[22px] tracking-[-0.5px] uppercase text-[#2f332f]">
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
                className="group inline-flex items-center justify-between gap-6 bg-white border border-black/[0.08] px-4 py-3 text-[14px] font-semibold tracking-[-0.3px] text-black hover:border-[#7ae559] hover:bg-[#f2f7f2] transition-colors"
              >
                {page.label}
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#08330d] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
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
              className="h-full bg-white hover:shadow-[0_24px_44px_-24px_rgba(8,51,13,0.4)] transition-shadow duration-300"
            >
              <Link href={`/blog/${post.slug}`} className="group flex flex-col h-full">
                <span className="relative block aspect-[1200/630] overflow-hidden bg-[#08330d]">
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
                  <span className="block min-h-[18px] text-[12px] font-bold uppercase tracking-[0.04em] text-[#08330d]">{post.category}</span>
                  <span className="font-display text-[30px] leading-[1.05] uppercase text-black min-h-[95px] line-clamp-3 group-hover:underline decoration-[#7ae559] decoration-4 underline-offset-4">
                    {post.title}
                  </span>
                  <span className="text-[15px] leading-[25px] text-[#2f332f] min-h-[75px] line-clamp-3">{post.description}</span>
                  <span className="mt-auto pt-2 text-[14px] font-semibold uppercase tracking-[-0.3px] text-[#08330d]">READ THE GUIDE →</span>
                </span>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
