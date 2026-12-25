import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/framer/Reveal";
import { FaqAccordion } from "@/components/FaqAccordion";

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
    <section aria-label="Frequently asked questions" className="page-shell w-full bg-white pt-12 md:pt-16 pb-12 md:pb-14">
      <div className="page-container grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <div className="flex flex-col gap-5 lg:sticky lg:top-28">
          <Reveal className="flex flex-col gap-3">
            <p className="m-0 text-[13px] md:text-[14px] font-semibold leading-[22px] md:leading-[23.8px] tracking-[-0.5px] uppercase text-[#08330d]">
              [ QUESTIONS, ANSWERED ]
            </p>
            <h2 className="m-0 font-display text-[40px] md:text-[48px] xl:text-[72px] leading-[1] tracking-[normal] md:tracking-[-1px] uppercase text-black">
              BEFORE YOU ASK US
            </h2>
          </Reveal>
          <p className="m-0 max-w-[440px] text-[16px] leading-[28px] text-[#2f332f]">
            More detail in our{" "}
            <Link href="/blog" className="font-semibold text-[#08330d] underline decoration-[#7ae559] decoration-4 underline-offset-4">
              guides for local businesses
            </Link>
            , or ask us directly on WhatsApp.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="#hire-us"
              className="inline-flex h-[48px] items-center justify-center gap-[6px] bg-[#08330d] px-[22px] text-[15px] font-semibold uppercase tracking-[-0.5px] text-white transition-colors duration-300 hover:bg-[#7ae559] hover:text-black"
            >
              START A PROJECT <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href="mailto:hello@digiroots.co"
              className="text-[14px] font-semibold uppercase tracking-[-0.5px] text-[#08330d] underline decoration-[#7ae559] decoration-4 underline-offset-4"
            >
              HELLO@DIGIROOTS.CO
            </a>
          </div>
        </div>
        <FaqAccordion faqs={HOME_FAQS} />
      </div>
    </section>
  );
}
