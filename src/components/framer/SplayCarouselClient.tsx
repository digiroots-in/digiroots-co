"use client";

import dynamic from "next/dynamic";
import type { CreativeSlide } from "@/data/digiroots";

const SplayDynamic = dynamic(() => import("@/components/framer/Splay"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[400px] sm:h-[480px] md:h-[560px] xl:h-[640px] bg-[#f2f7f2] flex items-center justify-center">
      <span className="text-[14px] font-semibold uppercase tracking-[-0.5px] text-[#08330d]">
        LOADING CREATIVES...
      </span>
    </div>
  ),
});

export function SplayCarouselClient({ slides }: { slides: CreativeSlide[] }) {
  const items = slides.map((slide) => ({
    media: "image",
    imageUrl: slide.image,
    link: slide.url,
  }));

  return (
    <div className="relative w-full h-[400px] sm:h-[480px] md:h-[560px] xl:h-[640px]">
      <SplayDynamic
        items={items}
        background="#f2f7f2"
        cardRadius={6}
        sheet={{
          width: 280,
          height: 360,
          gap: 48,
          centerY: 50,
          fit: "fill",
          fill: "#e5efe5",
        }}
        bend={{
          flatZone: 48,
          flare: 62,
          curve: 1.7,
          magnify: 40,
          blur: 14,
        }}
        pace={{
          autoplay: true,
          interval: 3.5,
          duration: 0.6,
          spread: 30,
          lean: 8,
          drag: true,
          sideClick: true,
          wheel: false,
          scrollMode: "step",
          newTab: true,
        }}
        switcher={{ show: false }}
      />
    </div>
  );
}