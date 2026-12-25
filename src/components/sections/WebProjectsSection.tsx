import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LazyGlassFolderGrid } from "@/components/LazyBelowFold";

export function WebProjectsSection() {
  return (
    <section id="web-projects" className="w-full bg-white px-[20px] md:px-[30px] py-[64px] md:py-[96px]">
      <div className="max-w-[1296px] mx-auto flex flex-col gap-10 md:gap-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div className="flex flex-col gap-3 max-w-[760px]">
            <p className="text-[13px] md:text-[14px] font-bold tracking-[0.04em] uppercase text-[#08330d] m-0">
              Websites we&apos;ve built
            </p>
            <h2 className="font-display text-[44px] md:text-[64px] xl:text-[84px] leading-[0.98] tracking-[-1px] uppercase text-black m-0">
              Live sites, real businesses
            </h2>
            <p className="text-[16px] md:text-[17px] leading-[28px] text-[#2f332f] m-0">
              Logistics, real estate, interiors, banking — fast, clear websites
              that make it easy for customers to call, WhatsApp and enquire.
            </p>
          </div>
          <Link
            href="/work"
            className="group inline-flex shrink-0 items-center gap-1.5 text-[15px] font-semibold uppercase tracking-[-0.3px] text-[#08330d] underline decoration-[#7ae559] decoration-4 underline-offset-4"
          >
            See all work
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </Link>
        </div>

        <LazyGlassFolderGrid />
      </div>
    </section>
  );
}
