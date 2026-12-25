"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// Decorative cursor trail + smooth scroll are desktop-only delight, never
// worth blocking first paint. They load after idle, only with a fine
// pointer, a wide viewport and no reduced-motion preference — so mobile
// and money pages ship none of this JS up front.
const CursorDotTrail = dynamic(
  () => import("@/components/framer/CursorDotTrail").then((m) => m.CursorDotTrail),
  { ssr: false },
);
const SmoothScroll = dynamic(
  () => import("@/components/SmoothScroll").then((m) => m.SmoothScroll),
  { ssr: false },
);

export function DeferredEffects() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const wide = window.matchMedia("(min-width: 1024px)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || !wide || reduced) return;

    let idleId = 0;
    let timeoutId = 0;
    const enable = () => setEnabled(true);
    if (typeof window.requestIdleCallback === "function") {
      idleId = window.requestIdleCallback(enable, { timeout: 3000 });
    } else {
      timeoutId = window.setTimeout(enable, 1500) as unknown as number;
    }
    return () => {
      if (idleId) window.cancelIdleCallback(idleId);
      if (timeoutId) window.clearTimeout(timeoutId);
    };
  }, []);

  if (!enabled) return null;
  return (
    <>
      <SmoothScroll />
      <CursorDotTrail color="#000000" colorInverted="#ffffff" size={10} hoverSize={42} borderWidth={1.5} />
    </>
  );
}
