import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BLOG_POSTS, blogCoverPath } from "@/data/blog";

const LOCAL_PAGES = [
  { label: "Digital marketing agency in Kolhapur", href: "/digital-marketing-agency-kolhapur" },
  { label: "Website development in Kolhapur", href: "/website-development-kolhapur" },
  { label: "Social media marketing in Kolhapur", href: "/social-media-marketing-kolhapur" },
  { label: "Digital marketing agency in Pune", href: "/digital-marketing-agency-pune" },
];

/** Local landing links + latest guides: internal linking with real covers. */
export function LocalGuidesSection() {
  const posts = [...BLOG_POSTS].sort((a, b) => b.datePublished.localeCompare(a.datePublished)).slice(0, 3);
  return (
    <section className="w-full bg-[#f8fbf8] border-y border-black/[0.06] px-[20px] md:px-[30px] py-[64px] md:py-[96px]">
      <div className="max-w-[1296px] mx-auto flex flex-col gap-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col gap-3 max-w-[720px]">
            <p className="text-[13px] md:text-[14px] font-bold tracking-[0.04em] uppercase text-[#08330d] m-0">
              Guides for local businesses
            </p>
            <h2 className="font-display text-[44px] md:text-[64px] xl:text-[84px] leading-[0.98] tracking-[-1px] uppercase text-black m-0">
              Straight answers, before you spend
            </h2>
            <p className="text-[16px] md:text-[17px] leading-[28px] text-[#2f332f] m-0">
              What marketing and websites really cost in Kolhapur, and how to
              choose an agency without getting burnt.
            </p>
          </div>
          <nav aria-label="Services by city" className="flex flex-col gap-2 shrink-0">
            {LOCAL_PAGES.map((page) => (
              <Link
                key={page.href}
                href={page.href}
                className="group inline-flex items-center justify-between gap-6 bg-white border border-black/[0.08] px-4 py-3 text-[14px] font-semibold tracking-[-0.3px] text-black hover:border-[#7ae559] hover:bg-[#f2f7f2] transition-colors"
              >
                {page.label}
                <ArrowUpRight className="w-4 h-4 text-[#08330d] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </Link>
            ))}
          </nav>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {posts.map((post) => (
            <article key={post.slug} className="bg-white border border-black/[0.06] hover:shadow-[0_20px_40px_-24px_rgba(8,51,13,0.35)] transition-shadow duration-300">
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
                  <span className="text-[12px] font-bold uppercase tracking-[0.04em] text-[#08330d]">{post.category}</span>
                  <span className="font-display text-[30px] leading-[1.05] uppercase text-black group-hover:underline decoration-[#7ae559] decoration-4 underline-offset-4">
                    {post.title}
                  </span>
                  <span className="text-[15px] leading-[25px] text-[#2f332f]">{post.description}</span>
                  <span className="mt-auto pt-2 text-[14px] font-semibold uppercase tracking-[-0.3px] text-[#08330d]">Read the guide →</span>
                </span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
