"use client";

import { LazyGlassFolderGrid } from "@/components/LazyBelowFold";
import { Reveal } from "@/components/framer/Reveal";

export function WebProjectsSection() {
  return (
    <section id="web-projects" className="page-shell w-full bg-paper section-y-sm">
      <div className="page-container flex flex-col gap-6 md:gap-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div className="flex min-w-0 flex-col gap-3">
              <p className="m-0 text-[13px] md:text-[14px] font-semibold leading-[22px] md:leading-[23.8px] tracking-[-0.5px] uppercase text-pine-800">
                [ BUILT, LAUNCHED &amp; LIVE ]
              </p>
              <h2 className="m-0 display-2 text-ink">
                WEB PROJECTS
              </h2>
            </div>
            <span className="hidden shrink-0 pt-1 text-right text-[13px] font-semibold leading-[22px] tracking-[-0.4px] uppercase text-pine-950 md:inline">
              [ HOVER A FOLDER TO PEEK — CLICK TO VISIT ]
            </span>
          </div>
        </Reveal>

        <LazyGlassFolderGrid />
      </div>
    </section>
  );
}
