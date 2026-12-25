"use client";

import dynamic from "next/dynamic";
import type { CreativeSlide } from "@/data/digiroots";

const LiquidGlassCarouselDynamic = dynamic(
  () =>
    import("@/components/framer/LiquidGlassCarousel").then(
      (mod) => mod.LiquidGlassCarousel
    ),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-[520px] md:h-[640px] xl:h-[700px] bg-mint-50 flex items-center justify-center">
        <span className="text-[14px] font-semibold uppercase tracking-[-0.5px] text-pine-800">
          LOADING CREATIVES...
        </span>
      </div>
    ),
  }
);

export function LiquidGlassCarouselClient({ slides }: { slides: CreativeSlide[] }) {
  return <LiquidGlassCarouselDynamic slides={slides} />;
}
