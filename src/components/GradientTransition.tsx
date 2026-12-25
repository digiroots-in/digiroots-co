"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

/**
 * Gradient Transition (after the @detailsdotso reel): soft gradient peaks
 * rise as you scroll, blending one section's background into the next.
 * The divider's base gradient runs `from` -> `to` (the neighbouring section
 * tones, so it auto-matches), while blurred elliptical peaks in the `to`
 * tone (plus a sage/lime glow) translate upward with scroll progress.
 * Reduced motion: static blend, no movement. Purely decorative.
 */
export function GradientTransition({
  from,
  to,
  glow = "#AFD883",
  className = "",
}: {
  from: string;
  to: string;
  glow?: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const peakY = useTransform(scrollYProgress, [0, 1], ["55%", "-18%"]);
  const peakY2 = useTransform(scrollYProgress, [0, 1], ["75%", "-5%"]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.25, 0.65, 0.35]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`relative -my-px h-[110px] w-full overflow-hidden md:h-[170px] ${className}`}
      style={{ backgroundImage: `linear-gradient(180deg, ${from} 0%, ${to} 100%)` }}
    >
      <motion.div
        className="absolute -bottom-[70%] left-[-10%] h-[150%] w-[65%] rounded-[100%] blur-3xl will-change-transform"
        style={{ backgroundColor: to, y: reduce ? "10%" : peakY }}
      />
      <motion.div
        className="absolute -bottom-[80%] right-[-12%] h-[160%] w-[70%] rounded-[100%] blur-3xl will-change-transform"
        style={{ backgroundColor: to, y: reduce ? "16%" : peakY2 }}
      />
      <motion.div
        className="absolute -bottom-[90%] left-[28%] h-[150%] w-[46%] rounded-[100%] blur-3xl will-change-transform"
        style={{
          backgroundColor: glow,
          opacity: reduce ? 0.4 : glowOpacity,
          y: reduce ? "22%" : peakY2,
        }}
      />
    </div>
  );
}
