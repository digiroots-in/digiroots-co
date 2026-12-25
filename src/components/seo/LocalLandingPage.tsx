import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BreadcrumbSchema, FaqSchema, ServiceSchema } from "@/components/StructuredData";
import { FaqAccordion } from "@/components/FaqAccordion";
import { SITE_PHONE_TEL, SITE_URL, WHATSAPP_URL, GBP_URL } from "@/lib/seo";

export interface LandingSection {
  heading: string;
  paragraphs: string[];
  list?: string[];
}

export interface LandingProps {
  eyebrow: string;
  h1: string;
  intro: string;
  services: [string, string][];
  faqs: [string, string][];
  related: [string, string][];
  /** Path of this page, e.g. "/digital-marketing-agency-kolhapur" (enables Service + Breadcrumb schema). */
  path?: string;
  serviceName?: string;
  areaServed?: string;
  sections?: LandingSection[];
  process?: [string, string][];
  industries?: string[];
  relatedReading?: [string, string][];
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
 * Render inline links in landing copy. Copy uses [label](/path) so the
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
      <Link key={i} href={href} className="font-semibold underline decoration-[#7ae559] decoration-[3px] underline-offset-4">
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

export function LocalLandingPage({
  eyebrow, h1, intro, services, faqs, related,
  path, serviceName, areaServed = "Kolhapur",
  sections = [], process = [], industries = [], relatedReading = [],
}: LandingProps) {
  return (
    <div id="top" className="min-h-screen bg-white text-black">
      <Navbar />
      <main id="main">
        {/* Hero spans the container: heading/intro/CTAs left, branded
            service panel right — no empty right quarter. */}
        <section className="page-shell w-full pt-[112px] md:pt-[124px] pb-[44px]">
          <div className="page-container grid lg:grid-cols-[minmax(0,1fr)_420px] gap-8 lg:gap-12 lg:items-stretch">
            <div>
              <p className="text-[14px] font-semibold leading-[23.8px] tracking-[-0.5px] uppercase text-[#08330d] mb-4">{eyebrow}</p>
              <h1 className="font-display text-[52px] md:text-[76px] xl:text-[88px] leading-[0.95] tracking-[-1px] uppercase">{h1}</h1>
              <p className="text-[18px] md:text-[20px] leading-[32px] max-w-[760px] mt-6">{renderInline(intro)}</p>
              <div className="flex flex-wrap gap-4 mt-9">
                <Link href="/contact" className="bg-black text-white px-7 h-[48px] inline-flex items-center font-semibold uppercase text-[15px] hover:bg-[#08330d]">Start a project ↗</Link>
                <Link href="/pricing" className="border-2 border-black px-7 h-[48px] inline-flex items-center font-semibold uppercase text-[15px] hover:bg-[#7ae559]">See pricing</Link>
                <a href={`tel:${SITE_PHONE_TEL}`} className="border-2 border-black px-7 h-[48px] inline-flex items-center font-semibold uppercase text-[15px] hover:bg-[#7ae559]">Call +91 70284 69067</a>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="bg-[#08330d] text-white px-7 h-[48px] inline-flex items-center font-semibold uppercase text-[15px] hover:bg-black">WhatsApp us</a>
                <a href={GBP_URL} target="_blank" rel="noopener noreferrer" className="px-2 h-[48px] inline-flex items-center font-semibold uppercase text-[15px] underline decoration-[#7ae559] decoration-4 underline-offset-4">Review us on Google</a>
              </div>
            </div>
            {/* Branded header visual (blog-cover style, no stock photo):
                the page's own services listed on the forest panel. */}
            <aside aria-label="What we do" className="relative overflow-hidden bg-[#08330d] text-white p-8 flex flex-col">
              <div aria-hidden="true" className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#7ae559] opacity-20" />
              <div aria-hidden="true" className="absolute -bottom-32 right-10 h-48 w-48 rounded-full border-[28px] border-[#7ae559] opacity-30" />
              <p className="relative text-[14px] font-semibold leading-[23.8px] tracking-[-0.5px] uppercase text-[#7ae559] mb-6">
                [ {areaServed} ]
              </p>
              <ul className="relative flex flex-col gap-5 list-none m-0 p-0">
                {services.map(([title, text]) => (
                  <li key={title} className="flex items-start gap-3">
                    <span aria-hidden="true" className="mt-2 h-2.5 w-2.5 shrink-0 bg-[#7ae559]" />
                    <span>
                      <span className="block font-display text-[34px] leading-none uppercase">{title}</span>
                      <span className="mt-1.5 block text-[14px] leading-[21px] text-[#d5ebd3] line-clamp-2">{text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <p className="relative mt-auto pt-10 text-[28px] font-bold leading-none tracking-[-1px]">
                digiroots<span className="text-[#7ae559]">.</span>
              </p>
            </aside>
          </div>
        </section>
        <section className="page-shell w-full pb-[44px]">
          <div className="page-container grid md:grid-cols-3 gap-6">
            {services.map(([title, text]) => (
              <article key={title} className="flex h-full flex-col bg-[#f3f7f6] p-8">
                <h2 className="font-display text-[32px] leading-none uppercase mb-4">{title}</h2>
                <p className="text-[16px] leading-[26px]">{renderInline(text)}</p>
              </article>
            ))}
          </div>
        </section>
        {/* Body: reading column + sticky right rail (CTA, related
            reading, related services) filling the container instead of
            a centred prose column with a large empty right side. */}
        <section className="page-shell w-full pb-[56px]">
          <div className="page-container grid lg:grid-cols-[minmax(0,1fr)_320px] gap-10 xl:gap-12 items-start">
            <div className="min-w-0 flex flex-col gap-12">
              {sections.map((section) => (
                <article key={section.heading}>
                  <h2 className="font-display text-[40px] md:text-[48px] leading-[1] uppercase mb-5">{section.heading}</h2>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 48)} className="text-[17px] leading-[29px] text-[#2f2e31] mb-4">{renderInline(paragraph)}</p>
                  ))}
                  {section.list && (
                    <ul className="mt-2 flex flex-col gap-2">
                      {section.list.map((item) => (
                        <li key={item} className="text-[16px] leading-[26px] text-[#2f2e31] pl-6 relative">
                          <span aria-hidden="true" className="absolute left-0 top-[10px] w-2.5 h-2.5 bg-[#7ae559]" />
                          {renderInline(item)}
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
              {process.length > 0 && (
                <div>
                  <h2 className="font-display text-[44px] uppercase mb-8">How we work</h2>
                  <ol className="grid md:grid-cols-2 gap-6 list-none m-0 p-0">
                    {process.map(([title, text], i) => (
                      <li key={title} className="flex h-full flex-col border-t-4 border-[#7ae559] bg-[#f3f7f6] p-8">
                        <span className="text-[13px] font-bold tracking-wide uppercase text-[#08330d]">Step {i + 1}</span>
                        <h3 className="font-display text-[28px] leading-none uppercase mt-2 mb-3">{title}</h3>
                        <p className="text-[16px] leading-[26px]">{renderInline(text)}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
              {industries.length > 0 && (
                <div>
                  <h2 className="font-display text-[44px] uppercase mb-6">Who this is for in {areaServed}</h2>
                  <ul className="flex flex-wrap gap-3 list-none m-0 p-0">
                    {industries.map((industry) => (
                      <li key={industry} className="border-2 border-black px-4 py-2 font-semibold uppercase text-[14px]">{industry}</li>
                    ))}
                  </ul>
                </div>
              )}
              <div>
                <h2 className="font-display text-[44px] uppercase mb-8">Frequently asked questions</h2>
                <FaqAccordion faqs={faqs.map(([q, a]) => ({ q, a: renderInline(a) }))} />
              </div>
            </div>
            <aside data-hide-whatsapp className="flex flex-col gap-6 lg:sticky lg:top-[100px]">
              <section className="bg-[#08330d] text-white p-7">
                <p className="text-[14px] font-semibold leading-[23.8px] tracking-[-0.5px] uppercase text-[#7ae559] mb-3">
                  [ Talk to us ]
                </p>
                <h2 className="font-display text-[32px] leading-none uppercase mb-3">Start a project</h2>
                <p className="text-[15px] leading-[25px] mb-6">
                  Tell us your business, city and goal, and we will quote exactly for your scope — no obligation.
                </p>
                <div className="flex flex-col gap-3">
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="bg-[#7ae559] text-[#08330d] px-6 h-[48px] inline-flex items-center justify-center font-semibold uppercase text-[15px] hover:bg-white">WhatsApp us</a>
                  <Link href="/pricing" className="border-2 border-white px-6 h-[48px] inline-flex items-center justify-center font-semibold uppercase text-[15px] hover:bg-white hover:text-[#08330d]">See pricing</Link>
                </div>
              </section>
              {relatedReading.length > 0 && (
                <section className="bg-[#f3f7f6] p-7">
                  <h2 className="font-display text-[32px] uppercase mb-4">Related reading</h2>
                  <ul className="flex flex-col gap-3 list-none m-0 p-0">
                    {relatedReading.map(([label, href]) => (
                      <li key={href}>
                        <Link href={href} className="font-semibold text-[16px] leading-[24px] underline decoration-[#7ae559] decoration-4 underline-offset-4">{label}</Link>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
              <nav aria-label="Related services" className="bg-[#f3f7f6] p-7">
                <h2 className="font-display text-[32px] uppercase mb-4">Related services</h2>
                <ul className="flex flex-col gap-3 list-none m-0 p-0">
                  {related.map(([label, href]) => (
                    <li key={href}>
                      <Link href={href} className="font-semibold uppercase text-[14px] underline decoration-[#7ae559] decoration-4 underline-offset-4">{label}</Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>
          </div>
        </section>
      </main>
      <Footer />
      <FaqSchema faqs={faqs.map(([q, a]) => ({ q, a: plainText(a) }))} />
      {path && serviceName && (
        <>
          <ServiceSchema name={serviceName} description={intro} path={path} areaServed={areaServed} />
          <BreadcrumbSchema items={[
            { name: "Home", url: `${SITE_URL}/` },
            { name: h1, url: `${SITE_URL}${path}` },
          ]} />
        </>
      )}
    </div>
  );
}
