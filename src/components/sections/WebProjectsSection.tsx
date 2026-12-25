"use client";

import { LazyGlassFolderGrid } from "@/components/LazyBelowFold";
import { Reveal } from "@/components/framer/Reveal";

export function WebProjectsSection() {
  return (
    <section
      id="web-projects"
      className="w-full bg-white px-[20px] md:px-[30px] pt-[56px] md:pt-[80px] pb-[32px] md:pb-[48px]"
    >
      <div className="max-w-[1296px] mx-auto flex flex-col gap-10 md:gap-12">
        <Reveal>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-3">
            <p className="text-[13px] md:text-[14px] font-semibold leading-[22px] md:leading-[23.8px] tracking-[-0.5px] uppercase text-[#08330d]">
              [ BUILT, LAUNCHED &amp; LIVE ]
            </p>
            <h2 className="font-display text-[40px] md:text-[48px] xl:text-[92px] leading-[1] tracking-[normal] md:tracking-[-1px] xl:tracking-[-2px] uppercase text-black">
              WEB PROJECTS
            </h2>
          </div>
          <span className="text-[13px] font-semibold tracking-[-0.4px] uppercase text-[#2f332f] hidden md:inline">
            [ HOVER A FOLDER TO PEEK — CLICK TO VISIT ]
          </span>
        </div>

        </Reveal>

        <LazyGlassFolderGrid />
      </div>
    </section>
  );
}
