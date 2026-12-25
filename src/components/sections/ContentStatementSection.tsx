"use client";

import Link from "next/link";
import { TextRevealOnScroll } from "@/components/framer/TextRevealOnScroll";

export function ContentStatementSection() {
  return (
    <section id="about" className="page-shell w-full bg-pine-900 section-y" data-cursor-theme="dark">
      <div className="page-container">
        <TextRevealOnScroll
          text="[ WE BLEND CREATIVITY, STRATEGY AND TECHNOLOGY TO HELP BRANDS GROW ONLINE ]"
          mutedColor="rgba(175, 216, 131, 0.45)"
          primaryColor="#FAFEF3"
          className="page-prose text-center [text-wrap:balance] text-[20px] md:text-[26px] font-semibold leading-[34px] md:leading-[40px] tracking-[-0.5px] uppercase"
        />
        <p className="mt-8 text-center text-[14px] md:text-[16px] font-semibold leading-[26px] tracking-[-0.3px] uppercase text-sage-300">
          Started at the end of 2026 by Ayush Kumbhar &amp; Aryan Bhopale — two
          BTech final-year students helping brands scale, improve sales and get
          leads.{" "}
          <Link href="/about" className="text-lime-500 underline underline-offset-4 hover:text-paper transition-colors">
            Our story →
          </Link>
        </p>
      </div>
    </section>
  );
}
