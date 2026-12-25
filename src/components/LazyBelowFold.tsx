"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

// Below-the-fold interactive blocks load only when the visitor scrolls near
// them, keeping their JS out of the homepage's first load. Placeholders
// reserve the same height, so nothing shifts when they arrive.
const GlassFolderGrid = dynamic(
  () => import("@/components/framer/GlassFolderGrid").then((m) => m.GlassFolderGrid),
  { ssr: false },
);
const HireUsForm = dynamic(
  () => import("@/components/HireUsForm").then((m) => m.HireUsForm),
  { ssr: false },
);
const FooterFruitNinja = dynamic(
  () => import("@/components/FooterFruitNinja").then((m) => m.FooterFruitNinja),
  { ssr: false },
);

function useNearViewport<T extends HTMLElement>(rootMargin = "700px") {
  const ref = useRef<T | null>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || near) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [near, rootMargin]);
  return { ref, near };
}

export function LazyGlassFolderGrid() {
  const { ref, near } = useNearViewport<HTMLDivElement>();
  return (
    <div ref={ref} className="min-h-[1500px] sm:min-h-[760px] xl:min-h-[380px]">
      {near ? <GlassFolderGrid /> : null}
    </div>
  );
}

export function LazyHireUsForm() {
  const { ref, near } = useNearViewport<HTMLDivElement>("900px");
  return (
    <div ref={ref} id="hire-us" className="min-h-[980px] md:min-h-[820px]">
      {near ? <HireUsForm /> : null}
    </div>
  );
}

export function LazyFooterGame() {
  const { ref, near } = useNearViewport<HTMLDivElement>("400px");
  const [desktop, setDesktop] = useState(false);
  useEffect(() => {
    setDesktop(
      window.matchMedia("(pointer: fine)").matches &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
  }, []);
  return <div ref={ref}>{near && desktop ? <FooterFruitNinja /> : null}</div>;
}
