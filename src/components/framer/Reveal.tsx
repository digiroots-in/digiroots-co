"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Scroll-reveal that can NEVER hide content.
 *
 * Server-rendered HTML ships fully visible (no opacity/transform inline
 * styles). After mount, only elements still below the viewport are
 * temporarily offset, then revealed by IntersectionObserver as they
 * scroll in. A fallback timer force-reveals regardless, and if JS or
 * IntersectionObserver is unavailable the content simply stays visible.
 * Reduced-motion users get no offset at all.
 */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const rect = el.getBoundingClientRect();
    // Already on screen (or above it): never hide it, even briefly.
    if (rect.top < window.innerHeight) return;

    el.style.setProperty("--reveal-y", `${y}px`);
    el.style.transitionDelay = `${delay}s`;
    el.classList.add("reveal-pending");

    let done = false;
    const reveal = () => {
      if (done) return;
      done = true;
      el.classList.remove("reveal-pending");
      el.classList.add("reveal-in");
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          reveal();
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -40px 0px", threshold: 0.05 },
    );
    observer.observe(el);

    // Safety net: content must never stay hidden if the observer misses.
    const fallback = window.setTimeout(reveal, 4000);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
      el.classList.remove("reveal-pending");
    };
  }, [delay, y]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
