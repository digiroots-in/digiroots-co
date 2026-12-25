"use client";

import { FeatureRibbonCards } from "@/components/framer/FeatureRibbonCards";
import { Reveal } from "@/components/framer/Reveal";
import { SERVICES_RIBBON } from "@/data/digiroots";

export function ServicesSection() {
  return (
    <section id="services" className="page-shell w-full bg-mint-50 section-y">
      <div className="page-container flex flex-col gap-6 md:gap-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div className="flex min-w-0 flex-col gap-3">
              <p className="m-0 text-[13px] md:text-[14px] font-semibold leading-[22px] md:leading-[23.8px] tracking-[-0.5px] uppercase text-pine-800">
                TOGETHER, WE TRANSFORM
              </p>
              <h2 className="m-0 display-2 text-ink">
                OUR SERVICES
              </h2>
            </div>
            <span className="hidden shrink-0 pt-1 text-right text-[13px] font-semibold leading-[22px] tracking-[-0.4px] uppercase text-pine-950 md:inline">
              [ HOVER OR FOCUS A CARD TO EXPAND ]
            </span>
          </div>
        </Reveal>

        <FeatureRibbonCards items={SERVICES_RIBBON} />
      </div>
    </section>
  );
}
