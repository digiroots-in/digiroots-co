"use client";

import { TextRevealOnScroll } from "@/components/framer/TextRevealOnScroll";

export function ContentStatementSection() {
  return (
    <section id="about" className="page-shell w-full bg-white py-10 md:py-12">
      <div className="page-container">
        <TextRevealOnScroll
          text="[ WE BLEND CREATIVITY, STRATEGY AND TECHNOLOGY TO HELP BRANDS GROW ONLINE ]"
          mutedColor="rgba(47, 51, 47, 0.45)"
          primaryColor="#08330d"
          className="page-prose text-center [text-wrap:balance] text-[20px] md:text-[26px] font-semibold leading-[34px] md:leading-[40px] tracking-[-0.5px] uppercase"
        />
      </div>
    </section>
  );
}
