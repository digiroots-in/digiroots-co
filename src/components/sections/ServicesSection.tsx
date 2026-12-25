"use client";

import { FeatureRibbonCards } from "@/components/framer/FeatureRibbonCards";
import { Reveal } from "@/components/framer/Reveal";
import { SERVICES_RIBBON } from "@/data/digiroots";

export function ServicesSection() {
  return (
    <section id="services" className="w-full bg-white px-[20px] md:px-[30px] pt-[48px] pb-[80px] md:pb-[114px]">
      <div className="max-w-[1296px] mx-auto flex flex-col gap-10">
        <Reveal>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-3">
            <p className="text-[14px] font-semibold leading-[23.8px] tracking-[-0.5px] uppercase text-[#08330d]">
              TOGETHER, WE TRANSFORM
            </p>
            <h2 className="font-display text-[40px] md:text-[48px] xl:text-[92px] leading-[1] tracking-[normal] md:tracking-[-1px] xl:tracking-[-2px] uppercase text-black max-w-[1000px]">
              OUR SERVICES
            </h2>
          </div>
          <span className="text-[13px] font-semibold tracking-[-0.4px] uppercase text-[#2f332f] hidden md:inline">
            [ HOVER OR FOCUS A CARD TO EXPAND ]
          </span>
        </div>

        </Reveal>

        <FeatureRibbonCards items={SERVICES_RIBBON} />
      </div>
    </section>
  );
}
