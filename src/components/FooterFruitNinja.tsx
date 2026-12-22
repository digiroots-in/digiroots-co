"use client";

import React, { useEffect, useRef, useState } from "react";

interface Fruit {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  rotation: number;
  vRot: number;
  kind: "watermelon" | "lime" | "orange" | "mango" | "plum";
  sliced: boolean;
}

interface SlicedHalf {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  rotation: number;
  vRot: number;
  kind: Fruit["kind"];
  side: -1 | 1;
  alpha: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
}

interface FloatingText {
  x: number;
  y: number;
  text: string;
  alpha: number;
  vy: number;
}

interface BladePoint {
  x: number;
  y: number;
  t: number;
}

const FRUIT_COLORS: Record<
  Fruit["kind"],
  { outer: string; inner: string; juice: string }
> = {
  watermelon: { outer: "#16a34a", inner: "#ef4444", juice: "#ef4444" },
  lime: { outer: "#4d7c0f", inner: "#7ae559", juice: "#7ae559" },
  orange: { outer: "#ea580c", inner: "#fb923c", juice: "#fb923c" },
  mango: { outer: "#eab308", inner: "#fde047", juice: "#facc15" },
  plum: { outer: "#7e22ce", inner: "#c084fc", juice: "#c084fc" },
};

const KINDS: Fruit["kind"][] = [
  "lime",
  "watermelon",
  "orange",
  "mango",
  "plum",
];

function distToSegment(
  px: number,
  py: number,
  x1: number,
  y1: number,
  x2: number,
  y2: number
) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const lenSq = dx * dx + dy * dy;
  if (lenSq === 0) return Math.hypot(px - x1, py - y1);
  const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / lenSq));
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}

export function FooterFruitNinja() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [score, setScore] = useState(0);
  const [mobileSliceMode, setMobileSliceMode] = useState(false);
  const mobileSliceRef = useRef(false);

  useEffect(() => {
    mobileSliceRef.current = mobileSliceMode;
  }, [mobileSliceMode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const footer = canvas.closest("footer");
    if (!footer) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let width = footer.clientWidth;
    let height = footer.clientHeight;

    const fruits: Fruit[] = [];
    const halves: SlicedHalf[] = [];
    const particles: Particle[] = [];
    const floatingTexts: FloatingText[] = [];
    const blade: BladePoint[] = [];

    let nextId = 1;
    let lastSpawn = 0;
    let lastTime = performance.now();
    let prevPointer: { x: number; y: number } | null = null;
    let isTouchActive = false;
    let comboCount = 0;
    let lastSliceTime = 0;

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      width = footer.clientWidth;
      height = footer.clientHeight;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawnFruit = () => {
      const count = Math.random() < 0.35 ? 2 : 1;
      for (let i = 0; i < count; i++) {
        const margin = Math.min(80, width * 0.15);
        const x = margin + Math.random() * Math.max(40, width - margin * 2);
        const radius = width < 640 ? 22 + Math.random() * 6 : 26 + Math.random() * 8;
        const targetPeak = height * (0.14 + Math.random() * 0.25);
        const gravity = 820;
        const riseDist = Math.max(180, height - targetPeak);
        const vy = -Math.sqrt(2 * gravity * riseDist);
        const dirToCenter = x < width / 2 ? 1 : -1;
        const vx = dirToCenter * (40 + Math.random() * 140);

        fruits.push({
          id: nextId++,
          x,
          y: height + radius,
          vx,
          vy,
          radius,
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 4,
          kind: KINDS[Math.floor(Math.random() * KINDS.length)],
          sliced: false,
        });
      }
    };

    const sliceFruit = (f: Fruit, sliceAngle: number, now: number) => {
      f.sliced = true;
      const palette = FRUIT_COLORS[f.kind];

      if (now - lastSliceTime < 350) {
        comboCount += 1;
      } else {
        comboCount = 1;
      }
      lastSliceTime = now;

      const pointsEarned = comboCount >= 2 ? comboCount : 1;
      setScore((s) => s + pointsEarned);

      floatingTexts.push({
        x: f.x,
        y: f.y - 12,
        text: comboCount >= 2 ? `COMBO x${comboCount}!` : "+1",
        alpha: 1,
        vy: -55,
      });

      const perpX = Math.cos(sliceAngle + Math.PI / 2);
      const perpY = Math.sin(sliceAngle + Math.PI / 2);
      for (const side of [-1, 1] as const) {
        halves.push({
          x: f.x + perpX * side * 6,
          y: f.y + perpY * side * 6,
          vx: f.vx + perpX * side * 120,
          vy: f.vy - 40,
          radius: f.radius,
          rotation: sliceAngle,
          vRot: side * (3 + Math.random() * 3),
          kind: f.kind,
          side,
          alpha: 1,
        });
      }

      for (let i = 0; i < 14; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 70 + Math.random() * 210;
        particles.push({
          x: f.x,
          y: f.y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 40,
          radius: 2.5 + Math.random() * 4,
          color: palette.juice,
          alpha: 1,
        });
      }
    };

    const handleSliceMove = (clientX: number, clientY: number) => {
      const rect = footer.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const now = performance.now();

      blade.push({ x, y, t: now });

      if (prevPointer) {
        const moveDist = Math.hypot(x - prevPointer.x, y - prevPointer.y);
        if (moveDist > 2) {
          const angle = Math.atan2(y - prevPointer.y, x - prevPointer.x);
          for (const f of fruits) {
            if (!f.sliced) {
              const d = distToSegment(f.x, f.y, prevPointer.x, prevPointer.y, x, y);
              if (d <= f.radius + 8) {
                sliceFruit(f, angle, now);
              }
            }
          }
        }
      }
      prevPointer = { x, y };
    };

    const onMouseMove = (e: MouseEvent) => {
      handleSliceMove(e.clientX, e.clientY);
    };

    const onMouseLeave = () => {
      prevPointer = null;
    };

    const onTouchStart = (e: TouchEvent) => {
      if (!mobileSliceRef.current) return;
      isTouchActive = true;
      const t = e.touches[0];
      if (!t) return;
      const rect = footer.getBoundingClientRect();
      prevPointer = { x: t.clientX - rect.left, y: t.clientY - rect.top };
      blade.push({ ...prevPointer, t: performance.now() });
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!mobileSliceRef.current || !isTouchActive) return;
      e.preventDefault();
      const t = e.touches[0];
      if (t) handleSliceMove(t.clientX, t.clientY);
    };

    const onTouchEnd = () => {
      isTouchActive = false;
      prevPointer = null;
    };

    const drawFruitBody = (
      x: number,
      y: number,
      r: number,
      rot: number,
      kind: Fruit["kind"],
      halfSide?: -1 | 1
    ) => {
      const pal = FRUIT_COLORS[kind];
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);

      if (halfSide !== undefined) {
        ctx.beginPath();
        if (halfSide === -1) {
          ctx.arc(0, 0, r, 0, Math.PI);
        } else {
          ctx.arc(0, 0, r, Math.PI, Math.PI * 2);
        }
        ctx.closePath();
        ctx.fillStyle = pal.outer;
        ctx.fill();

        ctx.beginPath();
        if (halfSide === -1) {
          ctx.arc(0, 0, r * 0.8, 0, Math.PI);
        } else {
          ctx.arc(0, 0, r * 0.8, Math.PI, Math.PI * 2);
        }
        ctx.closePath();
        ctx.fillStyle = pal.inner;
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.fillStyle = pal.outer;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(0, 0, r * 0.8, 0, Math.PI * 2);
        ctx.fillStyle = pal.inner;
        ctx.fill();

        ctx.fillStyle = "rgba(255,255,255,0.35)";
        ctx.beginPath();
        ctx.arc(-r * 0.25, -r * 0.25, r * 0.16, 0, Math.PI * 2);
        ctx.fill();

        if (kind === "watermelon" || kind === "lime") {
          ctx.fillStyle = "#08330d";
          for (let s = 0; s < 4; s++) {
            const ang = (s * Math.PI) / 2 + 0.4;
            ctx.beginPath();
            ctx.arc(Math.cos(ang) * r * 0.42, Math.sin(ang) * r * 0.42, 2, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
      ctx.restore();
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (now - lastSpawn > 1350 && fruits.length < 7) {
        spawnFruit();
        lastSpawn = now;
      }

      ctx.clearRect(0, 0, width, height);
      const gravity = 820;

      for (let i = fruits.length - 1; i >= 0; i--) {
        const f = fruits[i];
        if (f.sliced) {
          fruits.splice(i, 1);
          continue;
        }
        f.vy += gravity * dt;
        f.x += f.vx * dt;
        f.y += f.vy * dt;
        f.rotation += f.vRot * dt;

        if (f.x < f.radius && f.vx < 0) f.vx *= -0.8;
        if (f.x > width - f.radius && f.vx > 0) f.vx *= -0.8;

        drawFruitBody(f.x, f.y, f.radius, f.rotation, f.kind);

        if (f.y > height + f.radius + 40 && f.vy > 0) {
          fruits.splice(i, 1);
        }
      }

      for (let i = halves.length - 1; i >= 0; i--) {
        const h = halves[i];
        h.vy += gravity * dt;
        h.x += h.vx * dt;
        h.y += h.vy * dt;
        h.rotation += h.vRot * dt;
        h.alpha -= dt * 0.7;

        if (h.alpha <= 0 || h.y > height + 60) {
          halves.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.max(0, h.alpha);
        drawFruitBody(h.x, h.y, h.radius, h.rotation, h.kind, h.side);
        ctx.restore();
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.vy += gravity * 0.6 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.alpha -= dt * 1.3;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      for (let i = floatingTexts.length - 1; i >= 0; i--) {
        const ft = floatingTexts[i];
        ft.y += ft.vy * dt;
        ft.alpha -= dt * 1.1;
        if (ft.alpha <= 0) {
          floatingTexts.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.max(0, ft.alpha);
        ctx.fillStyle = "#7ae559";
        ctx.font = "700 22px 'Bebas Neue', sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(ft.text, ft.x, ft.y);
        ctx.restore();
      }

      while (blade.length > 0 && now - blade[0].t > 140) {
        blade.shift();
      }
      if (blade.length > 1) {
        for (let i = 1; i < blade.length; i++) {
          const p0 = blade[i - 1];
          const p1 = blade[i];
          const age = (now - p1.t) / 140;
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.strokeStyle = "#7ae559";
          ctx.globalAlpha = Math.max(0, 1 - age);
          ctx.lineWidth = Math.max(1.5, 7 * (1 - age));
          ctx.lineCap = "round";
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
      }

      animId = requestAnimationFrame(tick);
    };

    let visible = true;
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries.some((e) => e.isIntersecting);
        if (visible) {
          lastTime = performance.now();
          animId = requestAnimationFrame(tick);
        } else {
          cancelAnimationFrame(animId);
          animId = 0;
        }
      },
      { threshold: 0 }
    );
    io.observe(footer);

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(footer);

    footer.addEventListener("mousemove", onMouseMove, { passive: true });
    footer.addEventListener("mouseleave", onMouseLeave);
    footer.addEventListener("touchstart", onTouchStart, { passive: true });
    footer.addEventListener("touchmove", onTouchMove, { passive: false });
    footer.addEventListener("touchend", onTouchEnd);

    lastTime = performance.now();
    animId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animId);
      io.disconnect();
      ro.disconnect();
      footer.removeEventListener("mousemove", onMouseMove);
      footer.removeEventListener("mouseleave", onMouseLeave);
      footer.removeEventListener("touchstart", onTouchStart);
      footer.removeEventListener("touchmove", onTouchMove);
      footer.removeEventListener("touchend", onTouchEnd);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`absolute inset-0 z-10 pointer-events-none ${
          mobileSliceMode ? "touch-none" : ""
        }`}
      />

      {/* Score & Mobile Slice Toggle HUD */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-3 pb-4">
        <div className="inline-flex items-center gap-3">
          <span className="px-3 py-1 bg-[#7ae559] text-[#08330d] text-[12px] font-bold uppercase tracking-[-0.3px]">
            FRUIT NINJA — SCORE: {score}
          </span>
          <span className="hidden md:inline text-[12px] font-medium uppercase tracking-[-0.3px] text-[#d5ebd3]">
            [ MOVE CURSOR TO SLICE ]
          </span>
        </div>

        <button
          type="button"
          onClick={() => setMobileSliceMode((prev) => !prev)}
          className={`md:hidden px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[-0.3px] transition-colors cursor-pointer ${
            mobileSliceMode
              ? "bg-[#7ae559] text-[#08330d]"
              : "bg-white/15 text-white hover:bg-white/25"
          }`}
        >
          {mobileSliceMode ? "SLICE MODE: ON (TAP TO SCROLL)" : "TAP TO PLAY ON MOBILE"}
        </button>
      </div>
    </>
  );
}
