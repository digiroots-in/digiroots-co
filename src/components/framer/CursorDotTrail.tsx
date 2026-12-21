"use client";

import React, { useEffect, useRef } from "react";

interface CursorDotTrailProps {
  color?: string;
  colorInverted?: string;
  size?: number;
  hoverSize?: number;
  borderWidth?: number;
  spring?: number;
  friction?: number;
  trailDuration?: number;
}

interface TrailPoint {
  x: number;
  y: number;
  t: number;
  color: string;
}

/**
 * Ported from Framer module CursorDotTrail-ZDqFAE.js
 * Full-viewport 2D canvas spring-physics cursor dot with fading trail & hover ring morph.
 */
export function CursorDotTrail({
  color = "#000000",
  colorInverted = "#ffffff",
  size = 10,
  hoverSize = 42,
  borderWidth = 1.5,
  spring = 0.22,
  friction = 0.72,
  trailDuration = 260,
}: CursorDotTrailProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    const points: TrailPoint[] = [];
    const ball = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const target = { x: ball.x, y: ball.y };
    const velocity = { x: 0, y: 0 };
    let currentRadius = size / 2;
    let fillOpacity = 1;
    let strokeOpacity = 0;
    let isHoveringInteractive = false;
    let isOverDark = false;
    let hasMoved = false;

    const resize = () => {
      const dpr = Math.max(1, window.devicePixelRatio || 1);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const onMouseMove = (e: MouseEvent) => {
      hasMoved = true;
      target.x = e.clientX;
      target.y = e.clientY;

      const el = document.elementFromPoint(e.clientX, e.clientY);
      isHoveringInteractive = Boolean(
        el?.closest('a, button, [role="button"], [data-cursor="hover"]')
      );
      isOverDark = Boolean(el?.closest('[data-cursor-theme="dark"]'));
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("resize", resize);

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const animate = () => {
      const now = performance.now();
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      if (hasMoved) {
        const ax = (target.x - ball.x) * spring;
        const ay = (target.y - ball.y) * spring;
        velocity.x = (velocity.x + ax) * friction;
        velocity.y = (velocity.y + ay) * friction;
        ball.x += velocity.x;
        ball.y += velocity.y;

        const activeColor = isOverDark ? colorInverted : color;
        points.push({ x: ball.x, y: ball.y, t: now, color: activeColor });

        while (points.length > 0 && now - points[0].t > trailDuration) {
          points.shift();
        }

        const targetRadius = isHoveringInteractive ? hoverSize / 2 : size / 2;
        currentRadius = lerp(currentRadius, targetRadius, 0.18);
        fillOpacity = lerp(fillOpacity, isHoveringInteractive ? 0.12 : 1, 0.18);
        strokeOpacity = lerp(strokeOpacity, isHoveringInteractive ? 1 : 0, 0.18);

        // Draw fading trail
        if (points.length > 1) {
          for (let i = 1; i < points.length; i++) {
            const p0 = points[i - 1];
            const p1 = points[i];
            const age = (now - p1.t) / trailDuration;
            const alpha = Math.max(0, (1 - age) * 0.35);
            ctx.beginPath();
            ctx.moveTo(p0.x, p0.y);
            ctx.lineTo(p1.x, p1.y);
            ctx.strokeStyle = p1.color;
            ctx.globalAlpha = alpha;
            ctx.lineWidth = Math.max(1, (size * 0.55) * (1 - age));
            ctx.lineCap = "round";
            ctx.stroke();
          }
        }

        // Draw main cursor dot / hover ring
        ctx.globalAlpha = fillOpacity;
        ctx.beginPath();
        ctx.arc(ball.x, ball.y, currentRadius, 0, Math.PI * 2);
        ctx.fillStyle = activeColor;
        ctx.fill();

        if (strokeOpacity > 0.02) {
          ctx.globalAlpha = strokeOpacity;
          ctx.beginPath();
          ctx.arc(ball.x, ball.y, currentRadius, 0, Math.PI * 2);
          ctx.strokeStyle = activeColor;
          ctx.lineWidth = borderWidth;
          ctx.stroke();
        }

        ctx.globalAlpha = 1;
      }

      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", resize);
    };
  }, [color, colorInverted, size, hoverSize, borderWidth, spring, friction, trailDuration]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] hidden md:block"
    />
  );
}
