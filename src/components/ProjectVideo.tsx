"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

/**
 * Live-feeling portfolio frame: a muted, looping screen recording of the
 * project's landing page auto-scrolling in a sharp rectangle. Plays only
 * while on screen; poster shows before load and for reduced-motion users.
 */
export function ProjectVideo({
  src,
  poster,
  title,
  className = "",
}: {
  src?: string;
  poster: string;
  title: string;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const video = ref.current;
    if (!video || !src || reduce) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        }
      },
      { threshold: 0.25 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, [src, reduce]);

  return (
    <div className={`relative aspect-[16/10] overflow-hidden rounded-none bg-pine-900 ${className}`}>
      {src ? (
        <video
          ref={ref}
          poster={poster}
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={`${title} — scrolling preview of the live website`}
          className="absolute inset-0 h-full w-full object-cover object-top"
        >
          <source src={src} type="video/webm" />
          <source src={src.replace(/\.webm$/, ".mp4")} type="video/mp4" />
        </video>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={poster}
          alt={title}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-top"
        />
      )}
      <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 bg-ink/85 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-paper">
        <span className="h-1.5 w-1.5 rounded-full bg-lime-500" />
        Live site
      </span>
    </div>
  );
}
