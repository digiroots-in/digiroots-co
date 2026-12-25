"use client";

import dynamic from "next/dynamic";
import type { CreativeSlide } from "@/data/digiroots";

/**
 * The exact Framer Splay element Roots supplied
 * (https://framer.com/m/Splay-hCMXTwykOy7K.js@gAZ7qYjJgENYa907iOIe),
 * vendored in ./Splay.js — byte-identical to the live module except
 * the Framer-only addPropertyControls block and a local shim for
 * useIsStaticRenderer. Parameters are the module's own defaults
 * (readSettings in Splay.js), with only the sheet scaled up from
 * the 176x226 demo size to hero size at the same aspect ratio:
 *   sheet 240x308 (176x226 ratio), gap 72, radius 10, centreY 50
 *   bend  flatZone 48, flare 62, curve 1.7, magnify 40, blur 14
 *   pace  autoplay on (Roots: must auto-scroll), interval 3s,
 *         duration 0.6s, spread 30, lean 8, drag + sideClick on,
 *         scrollMode "step". Wheel is the one deliberate deviation
 *         from defaults (off, so the hero never hijacks page scroll).
 * Autoplay pauses offscreen / on reduced-motion inside the element;
 * hover/touch drag is native to it.
 */
const Splay = dynamic(() => import("@/components/framer/Splay"), {
  ssr: false,
  loading: () => null,
});

export function SplayLive({ slides }: { slides: CreativeSlide[] }) {
  const items = slides.map((slide) => ({
    media: "image",
    imageUrl: slide.image,
    link: slide.url,
  }));
  return (
    <div className="absolute inset-0" aria-hidden="false">
      <Splay
        items={items}
        background="#F0FBE8"
        cardRadius={10}
        sheet={{ width: 240, height: 308, gap: 72, centerY: 50, fit: "fill", fill: "#E5F7DD" }}
        bend={{ flatZone: 48, flare: 62, curve: 1.7, magnify: 40, blur: 14 }}
        pace={{
          autoplay: true,
          interval: 3,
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
