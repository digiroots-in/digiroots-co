"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import type { CreativeSlide } from "@/data/digiroots";

/**
 * Hero creative carousel — original Splay style, reliable motion.
 *
 * Faithful to the original WebGL Splay element (SplayCarouselClient
 * settings): tall #f2f7f2 stage (400/480/560/640px), 280x360 cards,
 * 48px gap, 6px radius, #e5efe5 fill, no captions, cards centred
 * vertically, flat centre zone with edge cards stretched taller
 * (flare 62%, curve 1.7), compressed (magnify 40%) and softened
 * (blur 14) toward the edges.
 *
 * Motion is pure CSS (.splay-track keyframes in globals.css): the
 * track auto-scrolls horizontally and loops seamlessly over a
 * duplicated set, so it moves with or without JS/hydration and can
 * never ship blank/static. JS only enhances: it applies the Splay
 * bend (scaleY/scaleX/blur by distance from centre) per card while
 * the stage is on screen. Pauses on hover/focus/touch; under
 * prefers-reduced-motion it becomes a manually scrollable strip.
 */
const CARD_W = 280;
const GAP = 48;
const PITCH = CARD_W + GAP;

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
      className={`flex shrink-0 items-center gap-[48px] pr-[48px] list-none m-0 p-0 ${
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
            data-splay-card
            className="block w-[280px] will-change-transform"
          >
            <span className="relative block h-[360px] w-[280px] overflow-hidden rounded-[6px] bg-[#e5efe5]">
              <Image
                src={slide.image}
                alt={`${slide.client} — ${slide.title.toLowerCase()}`}
                width={560}
                height={720}
                sizes="280px"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function HeroMarquee({ slides }: { slides: CreativeSlide[] }) {
  const stageRef = useRef<HTMLDivElement>(null);

  // Splay bend enhancement: edge cards stretch, compress and soften
  // exactly like the original shader (flatZone 48, flare 62,
  // curve 1.7, magnify 40, blur 14). Transform/filter only; if this
  // never runs, the CSS track still scrolls with flat cards.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const cards = Array.from(
      stage.querySelectorAll<HTMLElement>("[data-splay-card]"),
    );
    let raf = 0;
    let running = false;

    const bend = () => {
      const rect = stage.getBoundingClientRect();
      const centre = rect.left + rect.width / 2;
      const half = rect.width / 2;
      const flat = half * 0.48;
      for (const card of cards) {
        const r = card.getBoundingClientRect();
        const dx = Math.abs(r.left + r.width / 2 - centre);
        const t =
          half > flat
            ? Math.min(1, Math.max(0, (dx - flat) / (half - flat)))
            : 0;
        const stretch = 1 + 0.62 * Math.pow(t, 1.7);
        const compress = 1 / (1 + 0.4 * Math.pow(t, 1.6));
        const blur = 7 * Math.pow(t, 2.2);
        card.style.transform = `scale(${compress.toFixed(3)}, ${stretch.toFixed(3)})`;
        card.style.filter = blur > 0.15 ? `blur(${blur.toFixed(2)}px)` : "";
      }
      if (running) raf = requestAnimationFrame(bend);
    };

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((e) => e.isIntersecting);
        if (visible && !running) {
          running = true;
          raf = requestAnimationFrame(bend);
        } else if (!visible && running) {
          running = false;
          cancelAnimationFrame(raf);
        }
      },
      { threshold: 0 },
    );
    io.observe(stage);
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  return (
    <div
      ref={stageRef}
      className="splay-stage relative w-full overflow-hidden bg-[#f2f7f2] h-[400px] sm:h-[480px] md:h-[560px] xl:h-[640px]"
      role="region"
      aria-label="Client creatives carousel"
    >
      <div
        className="splay-track"
        style={
          {
            "--splay-set": `${slides.length * PITCH}px`,
            "--splay-duration": "42s",
          } as React.CSSProperties
        }
      >
        <SlideList slides={slides} />
        <SlideList slides={slides} duplicate />
        <SlideList slides={slides} duplicate />
      </div>
    </div>
  );
}
