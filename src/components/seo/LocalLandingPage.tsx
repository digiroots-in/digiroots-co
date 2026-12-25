import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BreadcrumbSchema, FaqSchema, ServiceSchema } from "@/components/StructuredData";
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

export function LocalLandingPage({
  eyebrow, h1, intro, services, faqs, related,
  path, serviceName, areaServed = "Kolhapur",
  sections = [], process = [], industries = [], relatedReading = [],
}: LandingProps) {
  return (
    <div id="top" className="min-h-screen bg-white text-black">
      <Navbar />
      <main id="main">
        <section className="w-full px-[20px] md:px-[30px] pt-[140px] pb-[72px]">
          <div className="max-w-[1296px] mx-auto">
            <span className="inline-block bg-[#7ae559] text-[#08330d] text-[13px] font-bold tracking-wide uppercase px-3 py-1 mb-6">{eyebrow}</span>
            <h1 className="font-display text-[56px] md:text-[92px] leading-[0.95] tracking-[-1px] uppercase max-w-[1000px]">{h1}</h1>
            <p className="text-[18px] md:text-[20px] leading-[32px] max-w-[760px] mt-8">{intro}</p>
            <div className="flex flex-wrap gap-4 mt-10">
              <Link href="/contact" className="bg-black text-white px-7 h-[48px] inline-flex items-center font-semibold uppercase text-[15px] hover:bg-[#08330d]">Start a project ↗</Link>
              <Link href="/pricing" className="border-2 border-black px-7 h-[48px] inline-flex items-center font-semibold uppercase text-[15px] hover:bg-[#7ae559]">See pricing</Link>
              <a href={`tel:${SITE_PHONE_TEL}`} className="border-2 border-black px-7 h-[48px] inline-flex items-center font-semibold uppercase text-[15px] hover:bg-[#7ae559]">Call +91 70284 69067</a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="bg-[#08330d] text-white px-7 h-[48px] inline-flex items-center font-semibold uppercase text-[15px] hover:bg-black">WhatsApp us</a>
              <a href={GBP_URL} target="_blank" rel="noopener noreferrer" className="px-2 h-[48px] inline-flex items-center font-semibold uppercase text-[15px] underline decoration-[#7ae559] decoration-4 underline-offset-4">Review us on Google</a>
            </div>
          </div>
        </section>
        <section className="w-full px-[20px] md:px-[30px] pb-[72px]">
          <div className="max-w-[1296px] mx-auto grid md:grid-cols-3 gap-6">
            {services.map(([title, text]) => (
              <article key={title} className="bg-[#f3f7f6] p-8">
                <h2 className="font-display text-[32px] leading-none uppercase mb-4">{title}</h2>
                <p className="text-[16px] leading-[26px]">{text}</p>
              </article>
            ))}
          </div>
        </section>
        {sections.length > 0 && (
          <section className="w-full px-[20px] md:px-[30px] pb-[72px]">
            <div className="max-w-[860px] mx-auto flex flex-col gap-12">
              {sections.map((section) => (
                <article key={section.heading}>
                  <h2 className="font-display text-[40px] md:text-[48px] leading-[1] uppercase mb-5">{section.heading}</h2>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 48)} className="text-[17px] leading-[29px] text-[#2f2e31] mb-4">{paragraph}</p>
                  ))}
                  {section.list && (
                    <ul className="mt-2 flex flex-col gap-2">
                      {section.list.map((item) => (
                        <li key={item} className="text-[16px] leading-[26px] text-[#2f2e31] pl-6 relative">
                          <span aria-hidden="true" className="absolute left-0 top-[10px] w-2.5 h-2.5 bg-[#7ae559]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>
          </section>
        )}
        {process.length > 0 && (
          <section className="w-full px-[20px] md:px-[30px] pb-[72px]">
            <div className="max-w-[1296px] mx-auto">
              <h2 className="font-display text-[44px] uppercase mb-8">How we work</h2>
              <ol className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {process.map(([title, text], i) => (
                  <li key={title} className="border-t-4 border-[#7ae559] bg-[#f3f7f6] p-8">
                    <span className="text-[13px] font-bold tracking-wide uppercase text-[#08330d]">Step {i + 1}</span>
                    <h3 className="font-display text-[28px] leading-none uppercase mt-2 mb-3">{title}</h3>
                    <p className="text-[16px] leading-[26px]">{text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}
        {industries.length > 0 && (
          <section className="w-full px-[20px] md:px-[30px] pb-[72px]">
            <div className="max-w-[860px] mx-auto">
              <h2 className="font-display text-[44px] uppercase mb-6">Who this is for in {areaServed}</h2>
              <ul className="flex flex-wrap gap-3">
                {industries.map((industry) => (
                  <li key={industry} className="border-2 border-black px-4 py-2 font-semibold uppercase text-[14px]">{industry}</li>
                ))}
              </ul>
            </div>
          </section>
        )}
        <section className="w-full px-[20px] md:px-[30px] pb-[96px]">
          <div className="max-w-[860px] mx-auto">
            <h2 className="font-display text-[44px] uppercase mb-8">Frequently asked questions</h2>
            {faqs.map(([q, a]) => (
              <div key={q} className="border-t border-black/15 py-6">
                <h3 className="font-semibold text-[18px] mb-2">{q}</h3>
                <p className="text-[16px] leading-[27px] text-[#2f2e31]">{a}</p>
              </div>
            ))}
            {relatedReading.length > 0 && (
              <div className="mt-10">
                <h2 className="font-display text-[32px] uppercase mb-4">Related reading</h2>
                <ul className="flex flex-col gap-2">
                  {relatedReading.map(([label, href]) => (
                    <li key={href}>
                      <Link href={href} className="font-semibold text-[16px] underline decoration-[#7ae559] decoration-4 underline-offset-4">{label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <nav aria-label="Related services" className="mt-10 flex flex-wrap gap-x-6 gap-y-2">
              {related.map(([label, href]) => (
                <Link key={href} href={href} className="font-semibold uppercase text-[14px] underline decoration-[#7ae559] decoration-4 underline-offset-4">{label}</Link>
              ))}
            </nav>
          </div>
        </section>
      </main>
      <Footer />
      <FaqSchema faqs={faqs.map(([q, a]) => ({ q, a }))} />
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
