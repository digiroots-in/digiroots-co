"use client";

import { TextRevealOnScroll } from "@/components/framer/TextRevealOnScroll";

export function ContentStatementSection() {
  return (
    <section id="about" className="w-full bg-white px-[20px] md:px-[30px] py-[48px]">
      <div className="max-w-[1296px] mx-auto flex justify-center">
        <TextRevealOnScroll
          text="[ WE BLEND CREATIVITY, STRATEGY AND TECHNOLOGY TO HELP BRANDS GROW ONLINE ]"
          mutedColor="rgba(47, 51, 47, 0.45)"
          primaryColor="#08330d"
          className="text-center max-w-[920px] text-[20px] md:text-[26px] font-semibold leading-[34px] md:leading-[40px] tracking-[-0.5px] uppercase"
        />
      </div>
    </section>
  );
}
