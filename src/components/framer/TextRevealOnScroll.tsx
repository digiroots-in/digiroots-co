"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "motion/react";

interface TextRevealOnScrollProps {
  text: string;
  mutedColor?: string;
  primaryColor?: string;
  className?: string;
  style?: React.CSSProperties;
}

interface WordProps {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  mutedColor: string;
  primaryColor: string;
}

function RevealWord({ word, progress, range, mutedColor, primaryColor, isLast }: WordProps & { isLast?: boolean }) {
  const color = useTransform(progress, range, [mutedColor, primaryColor]);

  return (
    <motion.span
      style={{ color, display: "inline-block", marginRight: isLast ? 0 : "0.28em" }}
    >
      {word}
    </motion.span>
  );
}

/**
 * Ported from Framer module Text-Reveal-on-Scroll-iAEwo4.js
 * Scrubs word-by-word color reveal against scrollYProgress.
 */
export function TextRevealOnScroll({
  text,
  mutedColor = "rgba(47, 46, 49, 0.22)",
  primaryColor = "#000000",
  className = "",
  style,
}: TextRevealOnScrollProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end center"],
  });

  const words = text.split(" ");

  return (
    <div ref={containerRef} className={className} style={style}>
      {words.map((word, index) => {
        const start = index / words.length;
        const end = Math.min(1, start + 1 / words.length);
        return (
          <RevealWord
            key={`${word}-${index}`}
            word={word}
            progress={scrollYProgress}
            range={[start, end]}
            mutedColor={mutedColor}
            primaryColor={primaryColor}
            isLast={index === words.length - 1}
          />
        );
      })}
    </div>
  );
}
