"use client";

import { SplayCarouselClient } from "@/components/framer/SplayCarouselClient";
import { GRAPHIC_CREATIVES } from "@/data/digiroots";

export function HeroSection() {
  return (
    <section
      className="w-full pt-[104px] md:pt-[140px] xl:pt-[126px] pb-[32px] md:pb-[42px] flex flex-col gap-[16px] md:gap-[20px]"
    >
      <div className="px-[20px] md:px-[30px] max-w-[1296px] w-full mx-auto flex flex-col gap-3 md:gap-4">
        <p className="text-[13px] md:text-[14px] font-semibold leading-[22px] md:leading-[23.8px] tracking-[-0.5px] uppercase text-[#08330d]">
          [ ITS CREATIVITY &amp; CONSISTENCY ]
        </p>

        <div className="flex flex-wrap items-center gap-3 md:gap-8">
          <h1 className="font-display text-[58px] sm:text-[76px] md:text-[100px] xl:text-[250px] leading-[0.95] md:leading-[1] tracking-[-1.5px] md:tracking-[-2px] uppercase text-black m-0">
            DIGIROOTS
          </h1>
          <span className="inline-flex items-center justify-center bg-[#7ae559] text-[#08330d] px-3.5 py-2.5 md:w-[138px] md:h-[65px] text-[12px] md:text-[15px] font-semibold leading-tight tracking-[-0.5px] uppercase text-center">
            BRAND STRATEGY
          </span>
        </div>
      </div>

      <SplayCarouselClient slides={GRAPHIC_CREATIVES} />

      <div className="px-[20px] md:px-[30px] max-w-[1296px] w-full mx-auto">
        <p className="text-[13px] md:text-[14px] font-semibold leading-[22px] md:leading-[23.8px] tracking-[-0.5px] uppercase text-[#08330d]">
          [ MARKETING ISN’T MAGIC ]
        </p>
      </div>
    </section>
  );
}
