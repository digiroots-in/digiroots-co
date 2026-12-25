import Image from "next/image";
import type { CreativeSlide } from "@/data/digiroots";

/**
 * Hero creative carousel: reliable CSS auto horizontal scroll.
 *
 * Replaces the WebGL Splay carousel, whose autoplay depended on
 * IntersectionObserver + rAF + WebGL and was reported not moving on
 * the preview. This is the same original creative cards (280x360
 * sheet, #f2f7f2 ground, 6px radius, tap through to Instagram) on a
 * pure-CSS marquee track (.marquee/.marquee-track in globals.css):
 * transform keyframes, duplicated aria-hidden half for a seamless
 * -50% loop, pauses on hover/focus/touch, and becomes a manually
 * scrollable strip under prefers-reduced-motion. No JS required for
 * the motion, so it moves even before/without hydration.
 */
function SlideList({
  slides,
  duplicate = false,
}: {
  slides: CreativeSlide[];
  duplicate?: boolean;
}) {
  return (
    <ul
      aria-hidden={duplicate || undefined}
      className={`flex shrink-0 items-stretch gap-6 pr-6 md:gap-12 md:pr-12 list-none m-0 p-0 ${
        duplicate ? "marquee-duplicate" : ""
      }`}
    >
      {slides.map((slide) => (
        <li key={`${duplicate ? "dup-" : ""}${slide.id}`} className="shrink-0">
          <a
            href={slide.url}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={duplicate ? -1 : undefined}
            aria-label={`${slide.client} on Instagram`}
            className="group block w-[220px] sm:w-[260px] md:w-[280px]"
          >
            <span className="relative block aspect-[280/360] overflow-hidden rounded-[6px] bg-[#e5efe5]">
              <Image
                src={slide.image}
                alt={`${slide.client} — ${slide.title.toLowerCase()}`}
                width={560}
                height={720}
                sizes="(max-width: 640px) 220px, 280px"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </span>
            <span className="mt-3 flex flex-col gap-0.5">
              <span className="text-[13px] font-bold uppercase tracking-[-0.3px] text-black group-hover:underline decoration-[#7ae559] decoration-4 underline-offset-4">
                {slide.client}
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[-0.2px] text-[#2f332f]">
                {slide.category}
              </span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function HeroMarquee({ slides }: { slides: CreativeSlide[] }) {
  return (
    <div
      className="marquee marquee-fade w-full bg-[#f2f7f2] py-8 md:py-10"
      role="region"
      aria-label="Client creatives carousel"
    >
      <div
        className="marquee-track"
        style={{ "--marquee-duration": "38s" } as React.CSSProperties}
      >
        <SlideList slides={slides} />
        <SlideList slides={slides} duplicate />
      </div>
    </div>
  );
}
