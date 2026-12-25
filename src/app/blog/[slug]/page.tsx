import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ArticleSchema, BreadcrumbSchema, FaqSchema } from "@/components/StructuredData";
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

/** Render inline links written as /path tokens in post copy. */
function renderInline(text: string) {
  const parts = text.split(/(\/(?:blog|pricing|contact|service|work|digital-marketing-agency-kolhapur|website-development-kolhapur|social-media-marketing-kolhapur|digital-marketing-agency-pune)(?:\/[a-z0-9-]+)?)/g);
  return parts.map((part, i) =>
    part.startsWith("/") ? (
      <Link key={i} href={part} className="font-semibold underline decoration-[#7ae559] decoration-[3px] underline-offset-4">
        {part}
      </Link>
    ) : (
      <span key={i}>{part}</span>
    ),
  );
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
    <div id="top" className="min-h-screen bg-white text-black">
      <Navbar />
      <main id="main">
        <article className="w-full px-[20px] md:px-[30px] pt-[140px] pb-[96px]">
          <div className="max-w-[860px] mx-auto">
            <nav aria-label="Breadcrumb" className="text-[14px] font-semibold uppercase mb-6">
              <Link href="/" className="hover:underline">Home</Link>
              <span aria-hidden="true"> / </span>
              <Link href="/blog" className="hover:underline">Blog</Link>
              <span aria-hidden="true"> / </span>
              <span>{post.category}</span>
            </nav>
            <span className="inline-block bg-[#7ae559] text-[#08330d] text-[13px] font-bold tracking-wide uppercase px-3 py-1 mb-6">{post.category}</span>
            <h1 className="font-display text-[52px] md:text-[84px] leading-[0.98] tracking-[-1px] uppercase mb-6">{post.title}</h1>
            <p className="text-[15px] font-semibold uppercase text-[#2f332f] mb-8">
              By Digiroots · {formatDate(post.datePublished)}
              {post.dateModified !== post.datePublished && <> · Updated {formatDate(post.dateModified)}</>}
            </p>
            <figure className="m-0 mb-12">
              <Image
                src={blogCoverPath(post.slug)}
                alt={post.coverAlt}
                width={1200}
                height={630}
                sizes="(max-width: 900px) 100vw, 860px"
                priority
                className="w-full h-auto aspect-[1200/630] object-cover bg-[#08330d]"
              />
            </figure>
            <p className="text-[20px] leading-[33px] font-medium border-l-4 border-[#7ae559] pl-6 mb-12">{renderInline(post.intro)}</p>

            {post.sections.map((section) => (
              <section key={section.heading} className="mb-12">
                <h2 className="font-display text-[38px] md:text-[46px] leading-[1] uppercase mb-4">{section.heading}</h2>
                <p className="text-[17px] leading-[29px] font-medium mb-4">{renderInline(section.answer)}</p>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 48)} className="text-[17px] leading-[29px] text-[#2f2e31] mb-4">{renderInline(paragraph)}</p>
                ))}
                {section.list && (
                  <ul className="mt-2 mb-4 flex flex-col gap-2">
                    {section.list.map((item) => (
                      <li key={item} className="text-[16px] leading-[26px] text-[#2f2e31] pl-6 relative">
                        <span aria-hidden="true" className="absolute left-0 top-[10px] w-2.5 h-2.5 bg-[#7ae559]" />
                        {renderInline(item)}
                      </li>
                    ))}
                  </ul>
                )}
                {section.table && (
                  <div className="overflow-x-auto my-6">
                    <table className="w-full border-collapse text-left text-[15px] leading-[23px]">
                      <thead>
                        <tr>
                          {section.table.headers.map((header) => (
                            <th key={header} className="bg-[#08330d] text-white font-semibold px-4 py-3">{header}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row) => (
                          <tr key={row.join("|")} className="border-b border-black/15">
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
              <h2 className="font-display text-[38px] md:text-[46px] leading-[1] uppercase mb-6">Frequently asked questions</h2>
              {post.faqs.map(([q, a]) => (
                <div key={q} className="border-t border-black/15 py-6">
                  <h3 className="font-semibold text-[18px] mb-2">{q}</h3>
                  <p className="text-[16px] leading-[27px] text-[#2f2e31]">{renderInline(a)}</p>
                </div>
              ))}
            </section>

            <section className="bg-[#f3f7f6] p-8 mb-12">
              <h2 className="font-display text-[36px] leading-none uppercase mb-4">Want an exact quote for your business?</h2>
              <p className="text-[16px] leading-[27px] mb-6">
                Market ranges are a starting point. Tell us your business, city and goal, and we will quote exactly for your scope — no obligation.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href={post.relatedLanding.href} className="bg-black text-white px-7 h-[48px] inline-flex items-center font-semibold uppercase text-[15px] hover:bg-[#08330d]">{post.relatedLanding.label}</Link>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="bg-[#08330d] text-white px-7 h-[48px] inline-flex items-center font-semibold uppercase text-[15px] hover:bg-black">WhatsApp us</a>
                <Link href="/contact" className="border-2 border-black px-7 h-[48px] inline-flex items-center font-semibold uppercase text-[15px] hover:bg-[#7ae559]">Contact</Link>
              </div>
            </section>

            {related.length > 0 && (
              <section>
                <h2 className="font-display text-[32px] uppercase mb-4">Keep reading</h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6 list-none m-0 p-0">
                  {related.map((p) => (
                    <li key={p.slug}>
                      <Link href={`/blog/${p.slug}`} className="group flex flex-col gap-3">
                        <span className="relative block aspect-[1200/630] overflow-hidden bg-[#08330d]">
                          <Image src={blogCoverPath(p.slug)} alt={p.coverAlt} width={1200} height={630} sizes="(max-width: 640px) 100vw, 50vw" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                        </span>
                        <span className="font-semibold text-[16px] leading-[24px] group-hover:underline decoration-[#7ae559] decoration-4 underline-offset-4">{p.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </article>
      </main>
      <Footer />
      <ArticleSchema
        title={post.title}
        description={post.description}
        path={`/blog/${post.slug}`}
        datePublished={post.datePublished}
        dateModified={post.dateModified}
        image={blogCoverPath(post.slug)}
      />
      <FaqSchema faqs={post.faqs.map(([q, a]) => ({ q, a }))} />
      <BreadcrumbSchema items={[
        { name: "Home", url: `${SITE_URL}/` },
        { name: "Blog", url: `${SITE_URL}/blog` },
        { name: post.title, url: `${SITE_URL}/blog/${post.slug}` },
      ]} />
    </div>
  );
}
