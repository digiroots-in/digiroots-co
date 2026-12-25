import Image from "next/image";
import type { CreativeSlide } from "@/data/digiroots";
import { SplayLive } from "./SplayLive";

/**
 * Hero carousel: the exact Framer Splay element (see SplayLive)
 * layered over a server-rendered still of the same cards in the
 * same splayed arrangement. The still is what paints first (and
 * what no-JS / failed-WebGL visitors keep) so the hero is never
 * blank; the live element covers it once hydrated and autoplays.
 * Still geometry mirrors the element: 240x308 cards, 72px gap,
 * edge cards flared (scaleY) and compressed (scaleX) per the
 * bend defaults (flatZone 48 / flare 62 / magnify 40).
 */
const SLOT_TRANSFORMS = [
  "scale(0.78, 1.42)",
  "scale(0.9, 1.18)",
  "scale(1, 1)",
  "scale(0.9, 1.18)",
  "scale(0.78, 1.42)",
];

export function HeroSplay({ slides }: { slides: CreativeSlide[] }) {
  const still = slides.slice(0, 5);
  return (
    <div
      className="splay-stage relative w-full overflow-hidden h-[440px] md:h-[520px] xl:h-[560px]"
      role="region"
      aria-label="Client creatives carousel"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center gap-[72px]"
      >
        {still.map((slide, i) => (
          <span
            key={slide.id}
            className="splay-still-card relative block h-[308px] w-[240px]"
            style={{ transform: SLOT_TRANSFORMS[i] }}
          >
            <Image
              src={slide.image}
              alt=""
              width={480}
              height={616}
              sizes="240px"
              loading={i === 2 ? "eager" : "lazy"}
              fetchPriority={i === 2 ? "high" : undefined}
              className="h-full w-full object-cover"
            />
          </span>
        ))}
      </div>
      <SplayLive slides={slides} />
    </div>
  );
}
