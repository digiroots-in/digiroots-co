"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ClientWork } from "@/data/digiroots";

interface Logo3DCarouselProps {
  items: ClientWork[];
  speed?: number;
  maxBlur?: number;
  height?: number;
}

/**
 * Ported from Framer module Logo-3D-Carousel-FHP9Di.js
 * DOM-based cylindrical 3D magnification & edge-blur marquee so real PNG/SVG/JPG
 * brand logos render crisply without canvas drawImage/SVG limitations.
 */
export function Logo3DCarousel({
  items,
  speed = 42,
  maxBlur = 1.2,
  height = 112,
}: Logo3DCarouselProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const [isPaused, setIsPaused] = useState(false);
  const pausedRef = useRef(false);

  useEffect(() => {
    pausedRef.current = isPaused;
  }, [isPaused]);

  // Repeat items 3x for seamless infinite wrap
  const repeatedItems = React.useMemo(
    () => [...items, ...items, ...items],
    [items]
  );

  useEffect(() => {
    const container = containerRef.current;
    if (!container || items.length === 0) return;

    let animId = 0;
    let offset = 0;
    let lastTime = performance.now();

    const slotWidth = 176;
    const cycleWidth = items.length * slotWidth;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!pausedRef.current) {
        offset = (offset + speed * dt) % cycleWidth;
      }

      const w = container.clientWidth || window.innerWidth;
      const center = w / 2;

      const minScale = 0.94;
      const maxScale = 1.06;
      const avgScale = (minScale + maxScale) / 2;
      const scaleConstant = (maxScale - minScale) / 2;
      const piDivCenter = Math.PI / Math.max(1, center);
      const centerDivPi = Math.max(1, center) / Math.PI;

      repeatedItems.forEach((_, idx) => {
        const el = itemRefs.current[idx];
        if (!el) return;

        let rawX = idx * slotWidth - offset;
        // Wrap around total repeated width so strip is always centered
        const totalW = repeatedItems.length * slotWidth;
        if (rawX < -slotWidth * 2) rawX += totalW;
        if (rawX > totalW - slotWidth * 2) rawX -= totalW;

        const itemCenter = rawX + slotWidth / 2;
        const distFromCenter = itemCenter - center;

        let warpedX: number;
        let finalScale: number;

        if (Math.abs(distFromCenter) <= center) {
          warpedX =
            avgScale * distFromCenter +
            scaleConstant * centerDivPi * Math.sin(distFromCenter * piDivCenter);
          finalScale = avgScale + scaleConstant * Math.cos(distFromCenter * piDivCenter);
        } else {
          const sign = Math.sign(distFromCenter);
          warpedX = sign * (avgScale * center) + minScale * (distFromCenter - sign * center);
          finalScale = minScale;
        }

        const drawX = center + warpedX - slotWidth / 2;
        const normalizedDist = Math.min(1, Math.abs(distFromCenter) / Math.max(1, center));
        const blurAmt = normalizedDist > 0.68 ? ((normalizedDist - 0.68) / 0.32) * maxBlur : 0;
        const alpha = Math.max(0.82, 1 - normalizedDist * 0.18);

        el.style.transform = `translate3d(${drawX.toFixed(1)}px, 0, 0) scale(${finalScale.toFixed(3)})`;
        el.style.opacity = alpha.toFixed(3);
        el.style.filter = blurAmt > 0.2 ? `blur(${blurAmt.toFixed(2)}px)` : "none";
      });

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, [items, repeatedItems, speed, maxBlur]);

  return (
    <div
      ref={containerRef}
      style={{ height: `${height}px` }}
      className="relative w-full overflow-hidden select-none bg-transparent [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="Digiroots Client 3D Logo Carousel"
    >
      {repeatedItems.map((item, idx) => (
        <a
          key={`${item.name}-${idx}`}
          ref={(el) => {
            itemRefs.current[idx] = el;
          }}
          href={item.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{ width: "176px", height: `${height}px` }}
          className="absolute top-0 left-0 flex flex-col items-center justify-center gap-1.5 px-3 will-change-transform"
        >
          {/* One fixed-height logo box for every brand, so avatars, wide
              wordmarks and text fallbacks share an optical size. */}
          <span className="flex h-[48px] w-full items-center justify-center">
            {item.logoSrc ? (
              <Image
                src={item.logoSrc}
                alt={item.name}
                width={item.isAvatar ? 112 : 336}
                height={item.isAvatar ? 112 : 88}
                className={
                  item.isAvatar
                    ? `h-[44px] w-[44px] rounded-full object-cover ${item.name === "HOTEL MAI MARATHI" ? "contrast-125 saturate-150 brightness-95" : ""}`
                    : item.name === "LUCKY FURNISHING"
                      ? "h-[34px] w-[34px] object-contain"
                      : item.name === "AMBAAI INFRA" || item.name === "APS TRANSLINES"
                        ? "max-h-[46px] w-auto max-w-[152px] object-contain"
                        : "max-h-[38px] w-auto max-w-[144px] object-contain"
                }
                style={{ objectFit: item.isAvatar ? "cover" : "contain" }}
              />
            ) : (
              <span className="font-display text-[22px] leading-none uppercase text-[#08330d] inline-flex items-baseline gap-1 whitespace-nowrap">
                {item.shortName}
                <span className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[#7ae559]" />
              </span>
            )}
          </span>
          <span className="max-w-full truncate whitespace-nowrap text-[11px] font-semibold uppercase tracking-[-0.3px] text-[#08330d]">
            {item.logoSrc ? item.shortName : item.category}
          </span>
        </a>
      ))}
    </div>
  );
}
