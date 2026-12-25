import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FeatureRibbonCards } from "@/components/framer/FeatureRibbonCards";
import { SERVICES_RIBBON } from "@/data/digiroots";

export function ServicesSection() {
  return (
    <section id="services" className="w-full bg-white px-[20px] md:px-[30px] py-[64px] md:py-[96px]">
      <div className="max-w-[1296px] mx-auto flex flex-col gap-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div className="flex flex-col gap-3 max-w-[760px]">
            <p className="text-[13px] md:text-[14px] font-bold tracking-[0.04em] uppercase text-[#08330d] m-0">
              What we do
            </p>
            <h2 className="font-display text-[44px] md:text-[64px] xl:text-[84px] leading-[0.98] tracking-[-1px] uppercase text-black m-0">
              Everything your brand needs to be found, remembered &amp; chosen
            </h2>
            <p className="text-[16px] md:text-[17px] leading-[28px] text-[#2f332f] m-0">
              One local team for your website, social media and ads — so your
              message stays consistent everywhere customers meet you.
            </p>
          </div>
          <Link
            href="/service"
            className="group inline-flex shrink-0 items-center gap-1.5 text-[15px] font-semibold uppercase tracking-[-0.3px] text-[#08330d] underline decoration-[#7ae559] decoration-4 underline-offset-4"
          >
            All services
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </Link>
        </div>

        <FeatureRibbonCards items={SERVICES_RIBBON} />
      </div>
    </section>
  );
}
