"use client";

import { motion, useReducedMotion } from "motion/react";
import { SplayCarouselClient } from "@/components/framer/SplayCarouselClient";
import { GRAPHIC_CREATIVES } from "@/data/digiroots";

/**
 * Original hero elements, improved: huge DIGIROOTS type, bracket eyebrow
 * and green BRAND STRATEGY pill — centred at a reduced size, then the
 * original auto-scrolling Splay carousel.
 *
 * Entrance is a CSS animation (.hero-rise in globals.css), NOT a JS
 * initial={{ opacity: 0 }}: server-rendered HTML must never ship the hero
 * invisible. If hydration/animation JS is delayed or fails, the CSS
 * animation still runs and ends at opacity 1 — content visible by
 * default, motion only enhances. Framer Motion is kept for the pill
 * micro-interaction with initial={false} so it never hides the pill.
 */
export function HeroSection() {
  const reduce = useReducedMotion();
  // Reduced motion is handled in CSS (globals.css collapses animation
  // duration), so server and client render identical markup.
  const rise = (delay: string) => ({ style: { animationDelay: delay } });
  const riseClass = "hero-rise ";

  return (
    <section
      id="creatives"
      className="w-full pt-[120px] md:pt-[148px] xl:pt-[140px] pb-[32px] md:pb-[42px] flex flex-col gap-[20px] md:gap-[28px]"
    >
      <div className="px-[20px] md:px-[30px] max-w-[1296px] w-full mx-auto flex flex-col items-center text-center gap-3 md:gap-4">
        <p
          {...rise("0.05s")}
          className={`${riseClass}text-[13px] md:text-[14px] font-semibold leading-[22px] md:leading-[23.8px] tracking-[-0.5px] uppercase text-[#08330d] m-0`}
        >
          [ ITS CREATIVITY &amp; CONSISTENCY ]
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 md:gap-6">
          <h1
            {...rise("0.15s")}
            className={`${riseClass}font-display text-[54px] sm:text-[72px] md:text-[96px] xl:text-[168px] leading-[0.95] tracking-[-1.5px] md:tracking-[-2px] uppercase text-black m-0`}
          >
            DIGIROOTS
          </h1>
          <motion.span
            initial={false}
            whileHover={reduce ? undefined : { rotate: -3, scale: 1.05 }}
            whileTap={reduce ? undefined : { scale: 0.96 }}
            transition={{ type: "spring", stiffness: 320, damping: 18 }}
            className="inline-flex items-center justify-center bg-[#7ae559] text-[#08330d] px-3.5 py-2.5 md:w-[128px] md:h-[60px] text-[12px] md:text-[15px] font-semibold leading-tight tracking-[-0.5px] uppercase text-center cursor-default select-none shadow-[0_10px_24px_-12px_rgba(122,229,89,0.9)]"
          >
            BRAND STRATEGY
          </motion.span>
        </div>
      </div>

      <div {...rise("0.45s")} className={riseClass.trim() || undefined}>
        <SplayCarouselClient slides={GRAPHIC_CREATIVES} />
      </div>

      <div
        {...rise("0.6s")}
        className={`${riseClass}px-[20px] md:px-[30px] max-w-[1296px] w-full mx-auto text-center`}
      >
        <p className="text-[13px] md:text-[14px] font-semibold leading-[22px] md:leading-[23.8px] tracking-[-0.5px] uppercase text-[#08330d] m-0">
          [ MARKETING ISN’T MAGIC ]
        </p>
      </div>
    </section>
  );
}
