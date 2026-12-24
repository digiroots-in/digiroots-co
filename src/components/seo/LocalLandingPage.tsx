import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FaqSchema } from "@/components/StructuredData";
import { SITE_PHONE_TEL, WHATSAPP_URL, GBP_URL } from "@/lib/seo";

export interface LandingProps {
  eyebrow: string;
  h1: string;
  intro: string;
  services: [string, string][];
  faqs: [string, string][];
  related: [string, string][];
}

export function LocalLandingPage({ eyebrow, h1, intro, services, faqs, related }: LandingProps) {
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
        <section className="w-full px-[20px] md:px-[30px] pb-[96px]">
          <div className="max-w-[860px] mx-auto">
            <h2 className="font-display text-[44px] uppercase mb-8">Frequently asked questions</h2>
            {faqs.map(([q, a]) => (
              <div key={q} className="border-t border-black/15 py-6">
                <h3 className="font-semibold text-[18px] mb-2">{q}</h3>
                <p className="text-[16px] leading-[27px] text-[#2f2e31]">{a}</p>
              </div>
            ))}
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
    </div>
  );
}
