import Link from "next/link";
import { Reveal } from "@/components/framer/Reveal";

export const HOME_FAQS: { q: string; a: string }[] = [
  {
    q: "What does Digiroots do?",
    a: "Digiroots is a digital marketing agency in Kolhapur and Pune. We build websites and handle social media, reels, branding and Meta/Google ads for local businesses — hotels, jewellers, institutes, retailers and service providers.",
  },
  {
    q: "Which areas do you serve?",
    a: "We work with businesses across Kolhapur and Pune, and remotely with brands elsewhere in Maharashtra and India. Most communication happens on call and WhatsApp, with in-person meetings in Kolhapur when needed.",
  },
  {
    q: "How much does digital marketing cost in Kolhapur?",
    a: "Published local packages commonly range from about ₹9,999 to ₹24,999 per month, with ad spend usually extra. Your exact cost depends on channels and content volume — our cost guide breaks down the market ranges, and we quote exactly for your scope.",
  },
  {
    q: "How do we start working together?",
    a: "Tell us about your business through the contact form or WhatsApp. We reply with questions, suggest a plan and quote, and only start once scope and price are clear — no obligation.",
  },
];

export function HomeFaqSection() {
  return (
    <section aria-label="Frequently asked questions" className="w-full bg-white px-[20px] md:px-[30px] pt-[56px] md:pt-[80px] pb-[32px] md:pb-[48px]">
      <div className="max-w-[1296px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-10 lg:gap-16">
        <div className="flex flex-col gap-4">
          <Reveal>
            <p className="text-[13px] md:text-[14px] font-semibold leading-[22px] md:leading-[23.8px] tracking-[-0.5px] uppercase text-[#08330d] m-0">
              [ QUESTIONS, ANSWERED ]
            </p>
            <h2 className="font-display text-[40px] md:text-[48px] xl:text-[72px] leading-[1] tracking-[normal] md:tracking-[-1px] uppercase text-black m-0">
              BEFORE YOU ASK US
            </h2>
          </Reveal>
          <p className="text-[16px] leading-[28px] text-[#2f332f] m-0 max-w-[420px]">
            More detail in our{" "}
            <Link href="/blog" className="font-semibold text-[#08330d] underline decoration-[#7ae559] decoration-4 underline-offset-4">
              guides for local businesses
            </Link>
            , or ask us directly on WhatsApp.
          </p>
        </div>
        <div>
          {HOME_FAQS.map((faq, i) => (
            <Reveal key={faq.q} delay={i * 0.08} y={20}>
              <div className="border-t border-black/15 py-6 first:border-t-0 first:pt-0 lg:first:pt-2">
              <h3 className="text-[18px] font-bold tracking-[-0.3px] text-black m-0 mb-2">{faq.q}</h3>
              <p className="text-[16px] leading-[27px] text-[#2f332f] m-0">{faq.a}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
