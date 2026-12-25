"use client";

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
      </div>
    </section>
  );
}
