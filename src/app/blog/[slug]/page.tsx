import type { Metadata } from "next";
import { GradientTransition } from "@/components/GradientTransition";
import { TONES } from "@/components/tones";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ArticleSchema, BreadcrumbSchema, FaqSchema } from "@/components/StructuredData";
import { FaqAccordion } from "@/components/FaqAccordion";
import { pageMetadata, SITE_URL, WHATSAPP_URL } from "@/lib/seo";
import { BLOG_POSTS, blogCoverPath, getBlogPost } from "@/data/blog";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  const base = pageMetadata({
    title: `${post.title} | Digiroots`,
    description: post.description,
    path: `/blog/${post.slug}`,
    image: blogCoverPath(post.slug),
    imageAlt: post.coverAlt,
  });
  return {
    ...base,
    keywords: post.keywords,
    openGraph: {
      ...base.openGraph,
      type: "article",
      publishedTime: post.datePublished,
      modifiedTime: post.dateModified,
      authors: ["Digiroots"],
    },
  };
}

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00+05:30`).toLocaleDateString("en-IN", {
    day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata",
  });
}

const LINK_LABELS: Record<string, string> = {
  "/pricing": "our pricing",
  "/contact": "contact us",
  "/service": "our services",
  "/work": "our work",
  "/blog": "our blog",
  "/digital-marketing-agency-kolhapur": "our digital marketing services in Kolhapur",
  "/digital-marketing-agency-pune": "our digital marketing services in Pune",
  "/website-development-kolhapur": "our website development services in Kolhapur",
  "/social-media-marketing-kolhapur": "our social media marketing services in Kolhapur",
  "/blog/digital-marketing-cost-kolhapur": "our digital marketing cost guide",
  "/blog/how-to-choose-digital-marketing-agency-kolhapur": "our guide to choosing a digital marketing agency in Kolhapur",
  "/blog/website-cost-kolhapur": "our website cost guide",
};

/**
 * Render inline links in post copy. Copy uses [label](/path) so the
 * visible anchor text is always descriptive; a bare /path token (legacy
 * copy) falls back to LINK_LABELS — a raw path is never shown as text.
 */
function renderInline(text: string) {
  const parts = text.split(/(\[[^\]]+\]\(\/[^)\s]+\)|\/(?:blog|pricing|contact|service|work|digital-marketing-agency-kolhapur|website-development-kolhapur|social-media-marketing-kolhapur|digital-marketing-agency-pune)(?:\/[a-z0-9-]+)?)/g);
  return parts.map((part, i) => {
    const md = part.match(/^\[([^\]]+)\]\((\/[^)\s]+)\)$/);
    const href = md ? md[2] : part.startsWith("/") ? part : null;
    if (!href) return <span key={i}>{part}</span>;
    return (
      <Link key={i} href={href} className="font-semibold underline decoration-lime-500 decoration-[3px] underline-offset-4">
        {md ? md[1] : (LINK_LABELS[href] ?? "read more")}
      </Link>
    );
  });
}

/** Plain-text version of copy for FAQ schema (labels kept, URLs dropped). */
function plainText(text: string) {
  return text
    .replace(/\[([^\]]+)\]\(\/[^)\s]+\)/g, "$1")
    .replace(/\/(?:blog|pricing|contact|service|work|digital-marketing-agency-kolhapur|website-development-kolhapur|social-media-marketing-kolhapur|digital-marketing-agency-pune)(?:\/[a-z0-9-]+)?/g,
      (path) => LINK_LABELS[path] ?? path);
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();
  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <div id="top" className="min-h-screen bg-paper text-ink">
      <Navbar />
      <main id="main">
        <article className="page-shell w-full page-top section-y">
          <div className="page-container">
            <nav aria-label="Breadcrumb" className="text-[14px] font-semibold uppercase mb-5">
              <Link href="/" className="hover:underline">Home</Link>
              <span aria-hidden="true"> / </span>
              <Link href="/blog" className="hover:underline">Blog</Link>
              <span aria-hidden="true"> / </span>
              <span>{post.category}</span>
            </nav>
            {/* Header: title/intro left, cover right — cover sits above the
                fold on desktop and the row spans the full container edge
                (same 30px gutter as the nav) instead of a centred prose
                column with empty space on both sides. */}
            <header className="grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] gap-8 lg:gap-12 lg:items-center mb-10 lg:mb-12">
              <div>
                <p className="text-[14px] font-semibold leading-[23.8px] tracking-[-0.5px] uppercase text-pine-800 mb-4">
                  [ {post.category} ]
                </p>
                <h1 className="font-display text-[44px] md:text-[60px] xl:text-[68px] leading-[0.98] tracking-[-1px] uppercase mb-5 text-ink">{post.title}</h1>
                <p className="text-[15px] font-semibold uppercase text-pine-950 mb-6">
                  By Digiroots · {formatDate(post.datePublished)}
                  {post.dateModified !== post.datePublished && <> · Updated {formatDate(post.dateModified)}</>}
                </p>
                <p className="text-[19px] leading-[31px] font-medium border-l-4 border-lime-500 pl-6">{renderInline(post.intro)}</p>
              </div>
              <figure className="m-0">
                <Image
                  src={blogCoverPath(post.slug)}
                  alt={post.coverAlt}
                  width={1200}
                  height={630}
                  sizes="(max-width: 1024px) 100vw, 540px"
                  priority
                  className="w-full h-auto aspect-[1200/630] object-cover bg-pine-900"
                />
              </figure>
            </header>
            {/* Body: reading column + right rail filling the container. */}
            <div className="grid lg:grid-cols-[minmax(0,1fr)_320px] gap-10 xl:gap-12 items-start">
            <div className="min-w-0 max-w-[760px]">
            {post.sections.map((section) => (
              <section key={section.heading} className="mb-10">
                <h2 className="display-3 leading-[1] mb-4">{section.heading}</h2>
                <p className="text-[17px] leading-[29px] font-medium mb-4">{renderInline(section.answer)}</p>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 48)} className="text-[17px] leading-[29px] text-pine-950 mb-4">{renderInline(paragraph)}</p>
                ))}
                {section.list && (
                  <ul className="mt-2 mb-4 flex flex-col gap-2">
                    {section.list.map((item) => (
                      <li key={item} className="text-[16px] leading-[26px] text-pine-950 pl-6 relative">
                        <span aria-hidden="true" className="absolute left-0 top-[10px] w-2.5 h-2.5 bg-lime-500" />
                        {renderInline(item)}
                      </li>
                    ))}
                  </ul>
                )}
                {section.table && (
                  <div className="overflow-x-auto my-6">
                    <table className="w-full min-w-[560px] border-collapse text-left text-[15px] leading-[23px]">
                      <thead>
                        <tr>
                          {section.table.headers.map((header) => (
                            <th key={header} className="bg-pine-800 text-paper font-semibold px-4 py-3">{header}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row) => (
                          <tr key={row.join("|")} className="border-b border-ink/15">
                            {row.map((cell, i) => (
                              <td key={i} className="px-4 py-3 align-top">{renderInline(cell)}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}

            <section className="mb-12">
              <h2 className="display-3 leading-[1] mb-6">Frequently asked questions</h2>
              <FaqAccordion
                faqs={post.faqs.map(([q, a]) => ({ q, a: renderInline(a) }))}
              />
            </section>

            <section className="bg-mint-100 border-t-4 border-leaf-600 p-8 lg:hidden">
              <h2 className="display-3 leading-none mb-4">Want an exact quote for your business?</h2>
              <p className="text-[16px] leading-[27px] mb-6">
                Market ranges are a starting point. Tell us your business, city and goal, and we will quote exactly for your scope — no obligation.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href={post.relatedLanding.href} className="btn btn-ink">{post.relatedLanding.label}</Link>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">WhatsApp us</a>
                <Link href="/contact" className="btn btn-outline">Contact</Link>
              </div>
            </section>

            </div>
            <aside data-hide-whatsapp className="flex flex-col gap-6 lg:sticky lg:top-[100px]">
              <section className="hidden lg:block bg-pine-900 text-paper p-7" data-cursor-theme="dark">
                <p className="text-[14px] font-semibold leading-[23.8px] tracking-[-0.5px] uppercase text-lime-500 mb-3">
                  [ Talk to us ]
                </p>
                <h2 className="display-4 leading-none mb-3">Want an exact quote for your business?</h2>
                <p className="text-[15px] leading-[25px] mb-6">
                  Tell us your business, city and goal, and we will quote exactly for your scope — no obligation.
                </p>
                <div className="flex flex-col gap-3">
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-lime w-full">WhatsApp us</a>
                  <Link href={post.relatedLanding.href} className="btn btn-outline-light w-full">{post.relatedLanding.label}</Link>
                </div>
              </section>
              {related.length > 0 && (
                <section className="bg-mint-50 p-7">
                  <h2 className="display-4 leading-none mb-4">Keep reading</h2>
                  <ul className="flex flex-col gap-5 list-none m-0 p-0">
                    {related.map((p) => (
                      <li key={p.slug}>
                        <Link href={`/blog/${p.slug}`} className="group flex flex-col gap-3">
                          <span className="relative block aspect-[1200/630] overflow-hidden bg-pine-800">
                            <Image src={blogCoverPath(p.slug)} alt={p.coverAlt} width={1200} height={630} sizes="(max-width: 1024px) 100vw, 300px" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                          </span>
                          <span className="font-semibold text-[16px] leading-[24px] group-hover:underline decoration-lime-500 decoration-4 underline-offset-4">{p.title}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </aside>
            </div>
          </div>
        </article>
      </main>
      <GradientTransition from={TONES.paper} to={TONES.ink} glow={TONES.sage300} />
      <Footer />
      <ArticleSchema
        title={post.title}
        description={post.description}
        path={`/blog/${post.slug}`}
        datePublished={post.datePublished}
        dateModified={post.dateModified}
        image={blogCoverPath(post.slug)}
      />
      <FaqSchema faqs={post.faqs.map(([q, a]) => ({ q, a: plainText(a) }))} />
      <BreadcrumbSchema items={[
        { name: "Home", url: `${SITE_URL}/` },
        { name: "Blog", url: `${SITE_URL}/blog` },
        { name: post.title, url: `${SITE_URL}/blog/${post.slug}` },
      ]} />
    </div>
  );
}
