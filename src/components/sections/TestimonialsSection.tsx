"use client";

import { motion, useReducedMotion } from "motion/react";
import { TESTIMONIALS } from "@/data/digiroots";
import { Reveal } from "@/components/framer/Reveal";

/** Brand-green heart mark (replaces the red ❤️ emoji). */
function HeartMark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-[18px] w-[18px] shrink-0"
      fill="#78B828"
      stroke="#0D451F"
      strokeWidth="1.6"
    >
      <path d="M12 20.7C6.4 16.9 3 13.6 3 9.9 3 7.2 5 5 7.6 5c1.7 0 3.3.9 4.4 2.4C13.1 5.9 14.7 5 16.4 5 19 5 21 7.2 21 9.9c0 3.7-3.4 7-9 10.8Z" />
    </svg>
  );
}

export function TestimonialsSection() {
  const reduce = useReducedMotion();
  return (
    <section className="page-shell w-full bg-paper section-y">
      <div className="page-container flex flex-col gap-6 md:gap-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div className="flex min-w-0 flex-col gap-3">
            <p className="m-0 inline-flex items-center gap-2 text-[13px] md:text-[14px] font-semibold leading-[22px] md:leading-[23.8px] tracking-[-0.5px] uppercase text-pine-800">
              <HeartMark />
              [ LOVED BY ]
            </p>
            <h2 className="m-0 display-2 text-ink">
              50K+ CREATORS &amp; BRANDS
            </h2>
            </div>
            <span className="hidden shrink-0 pt-1 text-right text-[13px] font-semibold leading-[22px] tracking-[-0.4px] uppercase text-pine-950 md:inline">
              [ REAL WORDS FROM REAL CLIENTS ]
            </span>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {TESTIMONIALS.map((t) => (
            <motion.div
              key={t.author}
              initial={false}
              whileHover={reduce ? undefined : { y: -4 }}
              className="flex h-full flex-col bg-mint-50 border-t-4 border-sage-300 p-6 md:p-8 transition-colors duration-300 hover:border-lime-500"
            >
              <p className="m-0 grow text-[20px] font-medium leading-[32px] tracking-[-0.5px] uppercase text-ink">
                “{t.quote}”
              </p>
              <div className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[14px] leading-[22px] tracking-[-0.5px] uppercase">
                <span className="font-semibold text-pine-800">{t.author}</span>
                <span className="text-pine-950">/ {t.role}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
