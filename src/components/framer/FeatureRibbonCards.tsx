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
              className="relative overflow-hidden cursor-pointer outline-none flex flex-col justify-between p-6 md:p-8 min-h-[260px] md:min-h-0 transition-[flex-grow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                flexGrow: isActive ? 2.4 : 1,
                flexBasis: 0,
                backgroundColor: "#0a0a0a",
              }}
            >
              {/* Background Image */}
              <Image
                src={item.image}
                alt={`${item.title} — Digiroots service`}
                fill
                sizes="(max-width: 768px) 100vw, 55vw"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out"
                style={{
                  transform: isActive ? "scale(1.04)" : "scale(1)",
                  filter: isActive ? "brightness(0.55)" : "brightness(0.38)",
                }}
              />
              {/* Scrim */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.15) 45%, rgba(0,0,0,0.82) 100%)",
                }}
              />

              {/* Top Row: Eyebrow + Accent Tag */}
              <div className="relative z-10 flex items-center justify-between gap-3">
                <span
                  className="text-[13px] font-semibold tracking-[-0.5px] text-white/85 uppercase"
                  style={{ fontFamily: "var(--font-inter), sans-serif" }}
                >
                  {item.eyebrow}
                </span>
                <span
                  className="px-3 py-1.5 text-[12px] font-semibold tracking-[-0.3px] text-black uppercase"
                  style={{
                    backgroundColor: item.accent,
                    fontFamily: "var(--font-inter), sans-serif",
                  }}
                >
                  {item.cta}
                </span>
              </div>

              {/* Bottom Row: Title + Expandable Description */}
              <div className="relative z-10 flex flex-col gap-3">
                <h3
                  className="text-white uppercase m-0 leading-[1.05]"
                  style={{
                    fontFamily: "var(--font-bebas), sans-serif",
                    fontSize: "clamp(32px, 3.2vw, 48px)",
                    letterSpacing: "-0.5px",
                  }}
                >
                  {item.title}
                </h3>

                <div
                  className={`transition-all duration-400 overflow-hidden ${
                    isActive
                      ? "max-h-40 opacity-100 translate-y-0"
                      : "max-h-24 md:max-h-0 md:opacity-0 md:translate-y-2"
                  }`}
                >
                  <p
                    className="text-white/90 text-[15px] leading-[1.6] tracking-[-0.2px] mb-3 max-w-[460px]"
                    style={{ fontFamily: "var(--font-inter), sans-serif" }}
                  >
                    {item.description}
                  </p>
                  <a
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="inline-flex items-center gap-1.5 text-white text-[14px] font-medium uppercase tracking-[-0.3px] hover:opacity-75 transition-opacity"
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
