"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import type { CreativeSlide } from "@/data/digiroots";

/**
 * Hero creative carousel — original Splay style, obviously present.
 *
 * The original WebGL Splay shader (Splay.js, settings in
 * SplayCarouselClient) warps a cylindrical sheet: cards are flat and
 * sharp at the centre and bend toward the edges. The bend here is
 * a moderated version of that look (visual QA: the full-strength
 * flare read over-bent and ragged): max rotateY ~22deg, scaleY
 * flare ~1.28, blur <=2px, mild scaleX compression, transform
 * origin at card centre so tops/baselines stay in rhythm.
 * Stage: #f2f7f2, 280x360 cards, 48px gap, 6px radius, #e5efe5
 * fill, no captions. Stage height fits the flared card height
 * (360 x 1.28 = 461px) so cards are never cropped by the stage.
 *
 * Previous attempt applied that bend from an IntersectionObserver +
 * rAF loop measuring getBoundingClientRect; on the preview it never
 * visibly applied and cards rendered flat. This version cannot fail
 * that way:
 *  - SSR ships every card PRE-BENT (inline transform computed from
 *    its slot), so the style is present in a static screenshot and
 *    with no JS at all, while the CSS track animation keeps it
 *    moving as a fallback.
 *  - On mount JS takes over BOTH the scroll and the bend in one rAF
 *    loop started unconditionally (no observer gate), computing
 *    each card's transform from its logical position — centre cards
 *    flat/sharp, edge cards rotateY-bent, taller, compressed,
 *    blurred and shaded, updated every frame as they travel.
 *  - Pauses on hover/focus/touch and offscreen; reduced-motion
 *    becomes a manually scrollable strip (bend still applied).
 */
const CARD_W = 280;
const GAP = 32;
const PITCH = CARD_W + GAP;
const SPEED = 55; // px per second
const ASSUMED_HALF = 960; // SSR bend reference (desktop stage half)

/** Splay bend for a card whose centre is dx px from stage centre. */
function bendStyle(dx: number, half: number) {
  const dir = dx === 0 ? 0 : Math.sign(dx);
  // Small flat zone (12% of half-width) so the bend is obvious on
  // every non-centre card, not only at the extreme edges. Original
  // shader flatZone was 48%, which reads flat on wide screens.
  const t = Math.min(
    1,
    Math.max(0, (Math.abs(dx) - half * 0.25) / (half * 0.75)),
  );
  const stretch = 1 + 0.15 * Math.pow(t, 1.7); // gentle flare (max 1.15)
  const compress = 1 - 0.04 * Math.pow(t, 1.6); // mild magnify, per-card
  const rotateY = dir * 13 * Math.pow(t, 1.1);
  const depth = -28 * t * t;
  const blur = 1 * t * t;
  const brightness = 1 - 0.02 * t;
  return {
    t,
    transform:
      `perspective(1400px) translateZ(${depth.toFixed(1)}px) ` +
      `rotateY(${rotateY.toFixed(2)}deg) ` +
      `scale(${compress.toFixed(3)}, ${stretch.toFixed(3)})`,
    filter:
      blur > 0.1
        ? `blur(${blur.toFixed(2)}px) brightness(${brightness.toFixed(3)})`
        : `brightness(${brightness.toFixed(3)})`,
  };
}

function SlideList({
  slides,
  setIndex,
  duplicate = false,
}: {
  slides: CreativeSlide[];
  setIndex: number;
  duplicate?: boolean;
}) {
  return (
    <ul
      aria-hidden={duplicate || undefined}
      className={`flex shrink-0 items-center gap-[32px] pr-[32px] list-none m-0 p-0 ${
        duplicate ? "marquee-duplicate" : ""
      }`}
    >
      {slides.map((slide, i) => {
        // SSR pre-bend: middle set's first card starts centred.
        const slot = setIndex * slides.length + i - slides.length;
        const bend = bendStyle(slot * PITCH, ASSUMED_HALF);
        return (
          <li key={`${setIndex}-${slide.id}`} className="shrink-0">
            <a
              href={slide.url}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={duplicate ? -1 : undefined}
              aria-label={`${slide.client} on Instagram`}
              data-splay-card
              className="splay-card block w-[280px] origin-center will-change-transform"
              style={
                {
                  transform: bend.transform,
                  filter: bend.filter,
                  "--bend": bend.t.toFixed(3),
                } as React.CSSProperties
              }
            >
              <span className="splay-card-face relative block h-[360px] w-[280px] overflow-hidden rounded-[6px] bg-[#dfe9df]">
                <Image
                  src={slide.image}
                  alt={`${slide.client} — ${slide.title.toLowerCase()}`}
                  width={560}
                  height={720}
                  sizes="280px"
                  loading={setIndex === 1 && i < 6 ? "eager" : "lazy"}
                  fetchPriority={setIndex === 1 && i < 3 ? "high" : undefined}
                  className="h-full w-full object-cover"
                />
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export function HeroMarquee({ slides }: { slides: CreativeSlide[] }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const track = trackRef.current;
    if (!stage || !track) return;
    const cards = Array.from(
      stage.querySelectorAll<HTMLElement>("[data-splay-card]"),
    );
    const setWidth = slides.length * PITCH;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const applyBend = (offset: number) => {
      const half = stage.clientWidth / 2;
      cards.forEach((card, idx) => {
        // Card centre relative to stage centre: track starts with
        // the middle set's first card centred at offset=setWidth.
        const dx = idx * PITCH - offset;
        const bend = bendStyle(dx, half);
        card.style.transform = bend.transform;
        card.style.filter = bend.filter;
        card.style.setProperty("--bend", bend.t.toFixed(3));
      });
    };

    if (reduced) {
      // Manual strip (CSS): bend by scroll position, no auto-scroll.
      const onScroll = () =>
        applyBend(setWidth - stage.clientWidth / 2 + CARD_W / 2 + stage.scrollLeft);
      onScroll();
      stage.addEventListener("scroll", onScroll, { passive: true });
      return () => stage.removeEventListener("scroll", onScroll);
    }

    // JS drives scroll + bend together. Start immediately and
    // unconditionally — no IntersectionObserver gate (that is what
    // left the previous version flat on the preview). The observer
    // below only pauses work while offscreen.
    track.style.animation = "none";
    let offset = setWidth;
    let raf = 0;
    let last = performance.now();
    let paused = false;
    let onScreen = true;

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!paused && onScreen) {
        offset += SPEED * dt;
        if (offset >= setWidth * 2) offset -= setWidth;
      }
      track.style.transform =
        `translate3d(${stage.clientWidth / 2 - CARD_W / 2 - offset}px, -50%, 0)`;
      applyBend(offset);
      raf = requestAnimationFrame(frame);
    };
    // Paint the bent state synchronously before the first frame.
    track.style.transform =
      `translate3d(${stage.clientWidth / 2 - CARD_W / 2 - offset}px, -50%, 0)`;
    applyBend(offset);
    raf = requestAnimationFrame(frame);

    const pause = () => {
      paused = true;
    };
    const resume = () => {
      paused = false;
      last = performance.now();
    };
    stage.addEventListener("pointerenter", pause);
    stage.addEventListener("pointerleave", resume);
    stage.addEventListener("focusin", pause);
    stage.addEventListener("focusout", resume);
    stage.addEventListener("touchstart", pause, { passive: true });
    stage.addEventListener("touchend", resume, { passive: true });

    const io = new IntersectionObserver(
      (entries) => {
        onScreen = entries.some((e) => e.isIntersecting);
        last = performance.now();
      },
      { threshold: 0 },
    );
    io.observe(stage);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      stage.removeEventListener("pointerenter", pause);
      stage.removeEventListener("pointerleave", resume);
      stage.removeEventListener("focusin", pause);
      stage.removeEventListener("focusout", resume);
      stage.removeEventListener("touchstart", pause);
      stage.removeEventListener("touchend", resume);
    };
  }, [slides.length]);

  return (
    <div
      ref={stageRef}
      className="splay-stage relative w-full overflow-hidden bg-[#f2f7f2] h-[432px] md:h-[448px] xl:h-[464px]"
      role="region"
      aria-label="Client creatives carousel"
    >
      <div
        ref={trackRef}
        className="splay-track"
        style={
          {
            "--splay-set": `${slides.length * PITCH}px`,
            "--splay-duration": `${(slides.length * PITCH) / SPEED}s`,
          } as React.CSSProperties
        }
      >
        <SlideList slides={slides} setIndex={0} duplicate />
        <SlideList slides={slides} setIndex={1} />
        <SlideList slides={slides} setIndex={2} duplicate />
      </div>
    </div>
  );
}
