"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import type { CreativeSlide } from "@/data/digiroots";

/**
 * Hero creative carousel — Framer "Splay" original, recreated in DOM.
 * Source: https://framer.com/m/Splay-hCMXTwykOy7K.js@gAZ7qYjJgENYa907iOIe
 * (vendored WebGL version in Splay.js; parameters below are the
 * component defaults + this site's sheet settings from
 * SplayCarouselClient). Shader math translated 1:1:
 *  - sheet: 280x360 cards, 48px gap, 6px radius, #e5efe5 fill,
 *    #f2f7f2 stage, centre Y 50%
 *  - bend: flatZone 48% of half-width, flare 62% (vertical stretch
 *    1 + 0.62*t^curve), curve 1.7, magnify 40% (horizontal
 *    compression 1 / (1 + 0.40*t^1.6)), edge blur 14*t^2.2
 *  - pace: autoplay step every 3.5s, slide time 0.6s easeSwing,
 *    speed spread 30% (zoom while moving), speed lean 8%
 * SSR ships cards pre-bent and CSS keeps a fallback scroll, so the
 * style is present and moving even before/without JS; JS then drives
 * the original step autoplay + bend together. Pauses on
 * hover/focus/touch/offscreen; reduced-motion = manual strip.
 */
const CARD_W = 280;
const GAP = 48;
const PITCH = CARD_W + GAP;
const STEP_INTERVAL = 3500; // autoplay interval (Framer pace.interval 3.5s)
const STEP_DURATION = 600; // slide time (pace.duration 0.6s)
const ASSUMED_HALF = 960; // SSR bend reference (desktop stage half)

/** Framer Splay bend for a card whose centre is dx px from stage centre.
 *  t = edgeT from the shader: 0 inside flatZone (48% of half-width),
 *  1 at the stage edge. speed/heading add spread+lean while stepping. */
function bendStyle(dx: number, half: number, speed = 0, heading = 1) {
  const flat = half * (0.48 + 0.52 * 0.18 * speed); // edgeStart()
  const t = Math.min(1, Math.max(0, (Math.abs(dx) - flat) / Math.max(half - flat, 1)));
  const stretch =
    (1 + 0.62 * Math.pow(t, 1.7)) * // flare 62%, curve 1.7
    (1 - 0.08 * speed * heading * (dx / Math.max(half, 1))); // lean 8%
  const compress = 1 / (1 + 0.4 * Math.pow(t, 1.6)); // magnify 40%
  const blur = 14 * Math.pow(t, 2.2); // edge blur 14
  return {
    t,
    transform: `scale(${compress.toFixed(3)}, ${stretch.toFixed(3)})`,
    filter: blur > 0.1 ? `blur(${blur.toFixed(2)}px)` : "none",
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
      className={`flex shrink-0 items-center gap-[48px] pr-[48px] list-none m-0 p-0 ${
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

    const applyBend = (offset: number, speed = 0) => {
      const half = stage.clientWidth / 2;
      cards.forEach((card, idx) => {
        // Card centre relative to stage centre: track starts with
        // the middle set's first card centred at offset=setWidth.
        const dx = idx * PITCH - offset;
        const bend = bendStyle(dx, half, speed, 1);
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
    let paused = false;
    let onScreen = true;
    let stepStart = 0;
    let stepFrom = offset;
    let nextStepAt = performance.now() + STEP_INTERVAL;
    const easeSwing = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const frame = (now: number) => {
      let speed = 0;
      if (!paused && onScreen) {
        if (stepStart === 0 && now >= nextStepAt) {
          stepStart = now;
          stepFrom = offset;
        }
        if (stepStart !== 0) {
          const t = Math.min(1, (now - stepStart) / STEP_DURATION);
          offset = stepFrom + PITCH * easeSwing(t);
          // Normalised slide speed for spread/lean (shader uSpeed).
          speed = Math.min(1, (t < 0.5 ? 12 * t * t : 3 * Math.pow(-2 * t + 2, 2)) / 3);
          if (t >= 1) {
            stepStart = 0;
            nextStepAt = now + STEP_INTERVAL;
            if (offset >= setWidth * 2) offset -= setWidth;
          }
        }
      } else {
        nextStepAt = now + STEP_INTERVAL;
        if (stepStart !== 0) { stepStart = 0; offset = stepFrom; }
      }
      const zoom = 1 + 0.3 * speed; // spread 30% while moving
      track.style.transform =
        `translate3d(${stage.clientWidth / 2 - CARD_W / 2 - offset * zoom}px, -50%, 0) scaleX(${zoom.toFixed(3)})`;
      applyBend(offset, speed);
      raf = requestAnimationFrame(frame);
    };
    track.style.transform =
      `translate3d(${stage.clientWidth / 2 - CARD_W / 2 - offset}px, -50%, 0)`;
    applyBend(offset);
    raf = requestAnimationFrame(frame);

    const pause = () => {
      paused = true;
    };
    const resume = () => {
      paused = false;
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
      className="splay-stage relative w-full overflow-hidden bg-[#f2f7f2] h-[520px] md:h-[600px] xl:h-[640px]"
      role="region"
      aria-label="Client creatives carousel"
    >
      <div
        ref={trackRef}
        className="splay-track"
        style={
          {
            "--splay-set": `${slides.length * PITCH}px`,
            "--splay-duration": `${slides.length * (STEP_INTERVAL / 1000)}s`,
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
