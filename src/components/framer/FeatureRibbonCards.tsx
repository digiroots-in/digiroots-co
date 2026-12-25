"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export interface RibbonCardItem {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  cta: string;
  href: string;
  accent: string;
  image: string;
}

interface FeatureRibbonCardsProps {
  items: RibbonCardItem[];
}

/**
 * Ported from Framer module FeatureRibbonCards-MIh7kP.js
 * Expanding flex-ribbon horizontal cards on desktop/tablet, stacked on mobile.
 * Collapsed cards keep a single-line eyebrow with the accent pill stacked
 * beneath it (never overlapping), and titles sit in a fixed-height,
 * bottom-aligned slot so every card shares the same baseline.
 */
export function FeatureRibbonCards({ items }: FeatureRibbonCardsProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <div className="w-full">
      <div className="flex flex-col md:flex-row w-full md:h-[520px] gap-3 md:gap-2">
        {items.map((item, idx) => {
          const isActive = activeIndex === idx;
          return (
            <div
              key={item.id}
              onMouseEnter={() => setActiveIndex(idx)}
              onFocus={() => setActiveIndex(idx)}
              tabIndex={0}
              role="button"
              aria-expanded={isActive}
              className="relative overflow-hidden cursor-pointer outline-none flex flex-col justify-between p-5 md:p-6 xl:p-8 min-h-[260px] md:min-h-0 transition-[flex-grow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                flexGrow: isActive ? 2.4 : 1,
                flexBasis: 0,
                backgroundColor: "#090D08",
              }}
            >
              {/* Background Image — bright and sharp, only a light grade */}
              <Image
                src={item.image}
                alt={`${item.title} — Digiroots service`}
                fill
                sizes="(max-width: 768px) 100vw, 60vw"
                quality={85}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out"
                style={{
                  transform: isActive ? "scale(1.03)" : "scale(1)",
                  filter: isActive
                    ? "brightness(0.86) saturate(1.06)"
                    : "brightness(0.72) saturate(1.02)",
                }}
              />
              {/* Scrim — just enough at the foot for the title to read */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(9,13,8,0.28) 0%, rgba(9,13,8,0.04) 42%, rgba(9,13,8,0.72) 100%)",
                }}
              />

              {/* Top: eyebrow on one line, accent pill beneath it */}
              <div className="relative z-10 flex flex-col items-start gap-2.5">
                <span
                  className="whitespace-nowrap text-[11px] xl:text-[12px] font-semibold tracking-[0.02em] text-paper uppercase [text-shadow:0_1px_8px_rgba(9,13,8,0.55)]"
                  style={{ fontFamily: "var(--font-inter), sans-serif" }}
                >
                  {item.eyebrow}
                </span>
                <span
                  className="shrink-0 whitespace-nowrap px-3 py-1.5 text-[12px] font-semibold tracking-[-0.3px] text-ink uppercase"
                  style={{
                    backgroundColor: item.accent,
                    fontFamily: "var(--font-inter), sans-serif",
                  }}
                >
                  {item.cta}
                </span>
              </div>

              {/* Bottom: title in a fixed slot so baselines align */}
              <div className="relative z-10 flex flex-col gap-3">
                <div className="flex min-h-[58px] md:min-h-[92px] items-end">
                  <h3
                    className="m-0 uppercase leading-[1.02] text-paper transition-[font-size] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{
                      fontFamily: "var(--font-bebas), sans-serif",
                      fontSize: isActive
                        ? "clamp(36px, 3.4vw, 48px)"
                        : "clamp(28px, 2.2vw, 34px)",
                      letterSpacing: "-0.5px",
                    }}
                  >
                    {item.title}
                  </h3>
                </div>

                <div
                  className={`transition-all duration-400 overflow-hidden ${
                    isActive
                      ? "max-h-40 opacity-100 translate-y-0"
                      : "max-h-24 md:max-h-40 md:opacity-0 md:translate-y-2 md:invisible"
                  }`}
                >
                  <p
                    className="text-paper/90 text-[15px] leading-[1.6] tracking-[-0.2px] mb-3 max-w-[460px]"
                    style={{ fontFamily: "var(--font-inter), sans-serif" }}
                  >
                    {item.description}
                  </p>
                  <a
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="inline-flex items-center gap-1.5 text-paper text-[14px] font-medium uppercase tracking-[-0.3px] hover:opacity-75 transition-opacity"
                    style={{ fontFamily: "var(--font-inter), sans-serif" }}
                  >
                    See this service <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
