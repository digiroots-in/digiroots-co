"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import * as THREE from "three";
import gsap from "gsap";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { CreativeSlide } from "@/data/digiroots";

interface LiquidGlassCarouselProps {
  slides: CreativeSlide[];
  panelHeight?: number;
  gap?: number;
  glide?: number;
  wheelSensitivity?: number;
  snap?: boolean;
  snapDistance?: number;
  snapDelay?: number;
  speedShrink?: number;
  lensShape?: "circle" | "square";
  lensRotation?: number;
  lensWidth?: number;
  lensHeight?: number;
  lensX?: number;
  lensY?: number;
  dispersion?: number;
  zoom?: number;
  blur?: number;
  glow?: number;
  blueRing?: number;
  blueColor?: string;
  shimmer?: boolean;
  rimWave?: number;
  entryAnimation?: boolean;
  focusScale?: number;
  background?: string;
  foreground?: string;
  showLabels?: boolean;
  showCursor?: boolean;
  pixelRatio?: number;
}

const fragmentShader = `
  #define PI 3.14159265
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uTex;
  uniform vec2  uRes;
  uniform vec2  uCenter;
  uniform float uSizeX;
  uniform float uSizeY;
  uniform float uAspect;
  uniform float uZoom;
  uniform float uDispersion;
  uniform float uBlur;
  uniform float uGlow;
  uniform float uWhiteGlow;
  uniform float uNovaSize;
  uniform float uBlueRing;
  uniform float uRingRadius;
  uniform float uRingWidth;
  uniform float uShimmer;
  uniform float uShimmerFreq;
  uniform float uShimmerSpeed;
  uniform float uShimmerDepth;
  uniform float uTime;
  uniform float uRimStart;
  uniform float uRimTangential;
  uniform float uRimInward;
  uniform float uRimFreq1;
  uniform float uRimFreq2;
  uniform vec3  uBlueColor;
  uniform float uRimLine;
  uniform float uRimLinePos;
  uniform float uRimLineWidth;
  uniform float uShape;
  uniform float uSquareRound;
  uniform float uRotation;
  uniform int   uSamples;

  const int MAX_SAMPLES = 16;

  float sdRoundBox(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + r;
    return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
  }

  vec3 glassLens(vec2 center, float aspectCorrect, out float outA) {
    vec2 p = vUv - center;
    p.x *= aspectCorrect;
    float ca = cos(uRotation), sa = sin(uRotation);
    p = mat2(ca, -sa, sa, ca) * p;
    vec2 halfSize = vec2(uSizeX, uSizeY);
    float dist = length(p / halfSize);
    outA = 0.0;

    float maskND;
    if (uShape > 0.5) {
      float corner = min(uSizeX, uSizeY) * clamp(uSquareRound, 0.0, 1.0);
      float sd = sdRoundBox(p, halfSize, corner);
      maskND = 1.0 + sd / min(uSizeX, uSizeY);
    } else {
      maskND = dist;
    }

    if (maskND > 1.0) return vec3(0.0);

    float shapeND = clamp(maskND, 0.0, 1.0);
    float nd = clamp(dist, 0.0, 1.0);
    vec2 offset = vUv - center;
    vec2 radialDir = normalize(offset + 1e-6);
    vec2 tangentDir = vec2(-radialDir.y, radialDir.x);
    float angle = atan(p.y, p.x);

    float pull = uZoom * 0.30 * nd * nd;
    float rimStrength = smoothstep(uRimStart, 1.0, nd);
    float fluidWave = sin(angle * uRimFreq1) * 0.55 + sin(angle * uRimFreq2) * 0.25;
    float rScreen = (uSizeX + uSizeY) * 0.5;

    vec2 rimOff = tangentDir * fluidWave * rimStrength * rScreen * uRimTangential;
    vec2 rimPull = -radialDir * rimStrength * rScreen * uRimInward;
    vec2 baseUV = center + offset * (1.0 - pull) + rimOff + rimPull;

    float rimMask = smoothstep(0.55, 1.0, nd);
    vec2 dispDir = offset * uDispersion * 0.004 * rimMask;

    int count = uSamples;
    if (count < 2) count = 2;
    if (count > MAX_SAMPLES) count = MAX_SAMPLES;

    vec3 col = vec3(0.0);
    vec3 caW = vec3(0.0);

    for (int i = 0; i < MAX_SAMPLES; i++) {
      if (i >= count) break;
      float t = float(i) / float(count - 1);
      vec2 sUV = baseUV + dispDir * (t - 0.5);
      vec3 sampleColor = texture2D(uTex, sUV).rgb;
      vec3 weight = vec3(
        exp(-pow((t - 0.00) / 0.38, 2.0)),
        exp(-pow((t - 0.50) / 0.38, 2.0)),
        exp(-pow((t - 1.00) / 0.38, 2.0))
      );
      col += sampleColor * weight;
      caW += weight;
    }

    col /= max(caW, vec3(0.001));

    float blurFade = 1.0 - smoothstep(0.72, 0.98, nd);
    if (uBlur > 0.01 && blurFade > 0.01) {
      vec2 blurRad = vec2(uBlur) / uRes * blurFade;
      vec3 bcol = vec3(0.0);
      float totalWeight = 0.0;
      for (float a = 0.0; a < PI * 2.0; a += PI * 2.0 / 6.0) {
        for (float rr = 0.4; rr <= 1.001; rr += 0.3) {
          vec2 o = vec2(cos(a), sin(a)) * blurRad * rr;
          float weight = 1.0 - rr * 0.38;
          bcol += texture2D(uTex, baseUV + o).rgb * weight;
          totalWeight += weight;
        }
      }
      col = mix(bcol / totalWeight, col, rimMask);
    }

    col *= mix(0.91, 1.0, smoothstep(0.0, 0.38, shapeND));

    float r2 = shapeND * shapeND * 0.25;
    float gs = max(uNovaSize * uGlow * 0.003, 0.004);
    float nova = exp(-r2 / gs) + exp(-r2 / (gs * 7.0)) * 0.18;
    nova *= uWhiteGlow * (uGlow / 17.0) * 1.15;
    col += vec3(nova);

    float dC = shapeND * 0.5;
    float tR = clamp(uRingRadius, 0.1, 0.49);
    float rW = max(uRingWidth, 0.003);

    float ring = exp(-pow((dC - tR) / rW, 2.0));
    ring *= uBlueRing * (uGlow / 17.0) * 1.8;

    if (uShimmer > 0.5) {
      ring *= sin(angle * uShimmerFreq + uTime * uShimmerSpeed) * uShimmerDepth + (1.0 - uShimmerDepth);
    }

    float aura = exp(-pow((dC - tR) / (rW * 6.0), 2.0)) * 0.28 * uBlueRing * (uGlow / 17.0);
    col += uBlueColor * (ring + aura);

    col += vec3(exp(-pow((dC - uRimLinePos) / max(uRimLineWidth, 0.0001), 2.0)) * uRimLine);
    outA = smoothstep(1.0, 0.93, maskND);
    return col;
  }

  void main() {
    vec3 outputColor = texture2D(uTex, vUv).rgb;
    float alpha = 0.0;
    vec3 lensColor = glassLens(uCenter, uAspect, alpha);
    outputColor = mix(outputColor, lensColor, alpha);
    gl_FragColor = vec4(outputColor, 1.0);
  }
`;

function makePlaceholderTexture(index: number, label: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 1200;
  canvas.height = 800;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const gradient = ctx.createLinearGradient(0, 0, 1200, 800);
    gradient.addColorStop(0, index % 2 === 0 ? "#08330d" : "#124d1a");
    gradient.addColorStop(1, "#031705");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#7ae559";
    ctx.font = "600 66px Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(label || `Creative ${index + 1}`, 600, 400);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Exact Next.js port of Framer's LiquidGlassCarousel (liquid-glass-carousel-SkrkTr.js).
 * Renders a WebGL infinite-glide horizontal strip of graphic design / social media creatives
 * behind a central circular refracting liquid-glass lens with drag, wheel, snap, and focus.
 */
export function LiquidGlassCarousel(props: LiquidGlassCarouselProps) {
  const merged = useMemo(
    () => ({
      panelHeight: 440,
      gap: 12,
      glide: 0.075,
      wheelSensitivity: 1,
      snap: true,
      snapDistance: 60,
      snapDelay: 120,
      speedShrink: 60,
      lensShape: "circle" as const,
      lensRotation: 65,
      lensWidth: 0.565,
      lensHeight: 1,
      lensX: 0.5,
      lensY: 0.5,
      dispersion: 11,
      zoom: 0,
      blur: 0,
      glow: 4.2,
      blueRing: 6,
      blueColor: "#7ae559",
      shimmer: true,
      rimWave: 0.6,
      entryAnimation: true,
      focusScale: 1.18,
      background: "#ffffff",
      foreground: "#000000",
      showLabels: true,
      showCursor: true,
      pixelRatio: 2,
      ...props,
    }),
    [props]
  );

  const mountRef = useRef<HTMLDivElement | null>(null);
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const engineRef = useRef<{
    closeFocus: () => void;
    step: (dir: number) => void;
    destroy: () => void;
  } | null>(null);
  const propsRef = useRef(merged);
  propsRef.current = merged;

  const [active, setActive] = useState(0);
  const [focused, setFocused] = useState(false);
  const [entryDone, setEntryDone] = useState(!merged.entryAnimation);
  const [canHover, setCanHover] = useState(true);
  const [initError, setInitError] = useState<string | null>(null);

  const slidesKey = useMemo(
    () => merged.slides.map((s) => `${s.image}|${s.client}|${s.title}`).join("::"),
    [merged.slides]
  );

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const media = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setCanHover(media.matches);
    update();
    media.addEventListener?.("change", update);
    return () => media.removeEventListener?.("change", update);
  }, []);

  const cursorEnabled = merged.showCursor && canHover;

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    setInitError(null);

    const cfg = () => propsRef.current;
    const sourceSlides = cfg().slides;
    let W = Math.max(1, mount.clientWidth);
    let H = Math.max(1, mount.clientHeight);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        failIfMajorPerformanceCaveat: false,
      });
    } catch {
      try {
        renderer = new THREE.WebGLRenderer({
          antialias: false,
          alpha: true,
          failIfMajorPerformanceCaveat: false,
        });
      } catch {
        setInitError("fallback");
        setEntryDone(true);
        return;
      }
    }

    const dpr = Math.min(window.devicePixelRatio || 1, cfg().pixelRatio);
    renderer.setPixelRatio(dpr);
    renderer.setSize(W, H);
    renderer.setClearColor(new THREE.Color(cfg().background), 1);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    renderer.domElement.style.touchAction = "pan-y";
    mount.style.touchAction = "pan-y";
    mount.appendChild(renderer.domElement);

    const panelHeightPx = () => {
      const base = cfg().panelHeight;
      if (W < 768) {
        return Math.max(200, Math.min(340, H * 0.7));
      }
      const byHeight = H * 0.56;
      const byWidth = W * 0.78;
      return Math.max(140, Math.min(base, byHeight, byWidth));
    };

    const gapPx = () => {
      const scale = panelHeightPx() / Math.max(1, cfg().panelHeight);
      return Math.max(6, cfg().gap * Math.min(1, scale));
    };

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-W / 2, W / 2, H / 2, -H / 2, -100, 100);
    camera.position.z = 10;

    const textureLoader = new THREE.TextureLoader();
    textureLoader.setCrossOrigin("anonymous");
    let userInteracted = false;

    const sources = sourceSlides.map((slide, index) => {
      const source: { texture: THREE.Texture | null; aspect: number } = {
        texture: null,
        aspect: 1.35,
      };
      textureLoader.load(
        slide.image,
        (texture) => {
          texture.minFilter = THREE.LinearMipmapLinearFilter;
          texture.generateMipmaps = true;
          texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
          texture.colorSpace = THREE.SRGBColorSpace;
          source.aspect = texture.image.width / texture.image.height;
          source.texture = texture;
          recomputeTotal();
          if (!userInteracted) {
            scroll = centerForIndex(0);
            target = scroll;
          }
        },
        undefined,
        () => {
          source.texture = makePlaceholderTexture(index, slide.client);
        }
      );
      return source;
    });

    const slotWidth = (i: number) => sources[i].aspect * panelHeightPx() + gapPx();
    let offsets: number[] = [];
    let totalWidth = 1;

    function recomputeTotal() {
      offsets = [];
      let sum = 0;
      sources.forEach((_, idx) => {
        offsets.push(sum);
        sum += slotWidth(idx);
      });
      totalWidth = Math.max(sum, 1);
    }
    recomputeTotal();

    function centerForIndex(index: number) {
      const count = sources.length;
      const loop = Math.floor(index / count);
      const sourceIndex = ((index % count) + count) % count;
      return offsets[sourceIndex] + slotWidth(sourceIndex) / 2 - gapPx() / 2 + loop * totalWidth;
    }

    function nearestIndex(value: number) {
      let best = 0;
      let bestDistance = Infinity;
      for (let i = 0; i < sources.length; i++) {
        const center = offsets[i] + slotWidth(i) / 2 - gapPx() / 2;
        const loop = Math.round((value - center) / totalWidth);
        const distance = Math.abs(center + loop * totalWidth - value);
        if (distance < bestDistance) {
          bestDistance = distance;
          best = i + loop * sources.length;
        }
      }
      return best;
    }

    function centerSourceIndex(value: number) {
      let best = 0;
      let bestDistance = Infinity;
      for (let i = 0; i < sources.length; i++) {
        const center = offsets[i] + slotWidth(i) / 2 - gapPx() / 2;
        const loop = Math.round((value - center) / totalWidth);
        const distance = Math.abs(center + loop * totalWidth - value);
        if (distance < bestDistance) {
          bestDistance = distance;
          best = i;
        }
      }
      return best;
    }

    const REPEATS = 4;
    const pool: Array<{
      mesh: THREE.Mesh;
      material: THREE.MeshBasicMaterial;
      sourceIndex: number;
      bound: boolean;
    }> = [];

    for (let repeat = 0; repeat < REPEATS; repeat++) {
      for (let i = 0; i < sources.length; i++) {
        const material = new THREE.MeshBasicMaterial({ color: 0xdddddd, transparent: true });
        const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), material);
        mesh.visible = false;
        scene.add(mesh);
        pool.push({ mesh, material, sourceIndex: i, bound: false });
      }
    }

    let scroll = centerForIndex(0);
    let target = scroll;
    let previousScroll = scroll;
    let scrollEnergy = 0;
    let pendingFocus: { sourceIndex: number } | null = null;
    let lastWheelAt = 0;
    let snapArmed = false;
    let lastCenter = -1;

    const rt = new THREE.WebGLRenderTarget(W * dpr, H * dpr);
    const lensScene = new THREE.Scene();
    const lensCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const lensUniforms = {
      uTex: { value: rt.texture },
      uRes: { value: new THREE.Vector2(W * dpr, H * dpr) },
      uCenter: { value: new THREE.Vector2(cfg().lensX, cfg().lensY) },
      uSizeX: { value: cfg().lensWidth },
      uSizeY: { value: cfg().lensHeight },
      uShape: { value: cfg().lensShape === "square" ? 1 : 0 },
      uSquareRound: { value: 0 },
      uRotation: { value: 0 },
      uAspect: { value: W / H },
      uZoom: { value: cfg().zoom },
      uDispersion: { value: cfg().dispersion },
      uBlur: { value: cfg().blur },
      uGlow: { value: cfg().glow },
      uWhiteGlow: { value: 0.24 },
      uNovaSize: { value: 12 },
      uBlueRing: { value: cfg().blueRing },
      uRingRadius: { value: 0.49 },
      uRingWidth: { value: 0.014 },
      uShimmer: { value: cfg().shimmer ? 1 : 0 },
      uShimmerFreq: { value: 12 },
      uShimmerSpeed: { value: 3.5 },
      uShimmerDepth: { value: 0.12 },
      uTime: { value: 0 },
      uRimStart: { value: 0.578 },
      uRimTangential: { value: cfg().rimWave },
      uRimInward: { value: 0 },
      uRimFreq1: { value: 2 },
      uRimFreq2: { value: 1 },
      uBlueColor: { value: new THREE.Color(cfg().blueColor) },
      uRimLine: { value: 1.4 },
      uRimLinePos: { value: 0.488 },
      uRimLineWidth: { value: 0.003 },
      uSamples: { value: 16 },
    };

    const lensMaterial = new THREE.ShaderMaterial({
      uniforms: lensUniforms,
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position.xy, 0.0, 1.0);
        }
      `,
      fragmentShader,
    });
    const lensQuad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), lensMaterial);
    lensScene.add(lensQuad);

    const entryEnabled = cfg().entryAnimation;
    const focusState: {
      active: boolean;
      sourceIndex: number;
      poolIndex: number;
      lensFx: number;
      animation: gsap.core.Timeline | null;
    } = {
      active: false,
      sourceIndex: -1,
      poolIndex: -1,
      lensFx: entryEnabled ? 0 : 1,
      animation: null,
    };

    const drop = new Array(pool.length).fill(0);
    const entry = new Array(pool.length).fill(entryEnabled ? 0 : 1);
    const grow = new Array(pool.length).fill(entryEnabled ? 0 : 1);
    const lastCenterX = new Array<number | undefined>(pool.length);

    let focusScale = 1;
    let entryActive = entryEnabled;
    let entrySettled = false;
    let entryTimeline: gsap.core.Timeline | null = null;
    let panelRects: Array<{
      left: number;
      right: number;
      top: number;
      bottom: number;
      poolIndex: number;
      sourceIndex: number;
      centerX: number;
    }> = [];
    let centeredPanel: { sourceIndex: number; poolIndex: number; centerX: number } | null = null;

    function layout() {
      panelRects = [];
      centeredPanel = null;
      let centeredDistance = Infinity;
      const half = W / 2;
      const currentPanelHeight = panelHeightPx();
      const currentGap = gapPx();
      const buffer = currentPanelHeight;

      pool.forEach((item, poolIndex) => {
        const repeat = Math.floor(poolIndex / sources.length);
        const sourceIndex = item.sourceIndex;
        const source = sources[sourceIndex];
        const centerInLoop = offsets[sourceIndex] + slotWidth(sourceIndex) / 2 - currentGap / 2;
        let x = centerInLoop - scroll;
        x = ((x % totalWidth) + totalWidth) % totalWidth;
        x += (repeat - Math.floor(REPEATS / 2)) * totalWidth;
        if (x > half + totalWidth) {
          x -= totalWidth * REPEATS;
        }

        const centerX = x;
        const inEntry = entryActive || entrySettled;
        if (!inEntry && (centerX < -half - buffer || centerX > half + buffer)) {
          item.mesh.visible = false;
          lastCenterX[poolIndex] = undefined;
          return;
        }

        lastCenterX[poolIndex] = centerX;
        const shrink = 1 - 0.25 * scrollEnergy;
        const height = currentPanelHeight * shrink;
        const width = source.aspect * currentPanelHeight * shrink;

        if (source.texture && !item.bound) {
          item.material.map = source.texture;
          item.material.color.set(0xffffff);
          item.material.needsUpdate = true;
          item.bound = true;
        }

        let y = 0;
        let drawWidth = width;
        let drawHeight = height;
        const isFocused = focusState.active && focusState.poolIndex === poolIndex;
        if (isFocused) {
          drawWidth *= focusScale;
          drawHeight *= focusScale;
        } else if (drop[poolIndex] > 0) {
          y = -drop[poolIndex] * H * 1.4;
        }

        let finalX = centerX;
        let finalY = y;
        let finalWidth = drawWidth;
        let finalHeight = drawHeight;

        if (inEntry) {
          const p = entry[poolIndex];
          const g = grow[poolIndex];
          const entryMin = Math.min(80, currentPanelHeight * 0.35);
          const currentHeight = entryMin + (drawHeight - entryMin) * g;
          finalHeight = currentHeight;
          finalWidth = currentHeight * source.aspect;

          const centeredSource = centerSourceIndex(scroll);
          let distanceIndex = sourceIndex - centeredSource;
          if (distanceIndex > sources.length / 2) distanceIndex -= sources.length;
          if (distanceIndex < -sources.length / 2) distanceIndex += sources.length;

          const middleRepeat = Math.floor(REPEATS / 2);
          if (repeat !== middleRepeat) {
            item.mesh.visible = false;
            lastCenterX[poolIndex] = undefined;
            return;
          }

          const currentSlotHeight = (s: number) =>
            entryMin + (currentPanelHeight - entryMin) * grow[middleRepeat * sources.length + s];

          let offset = 0;
          if (distanceIndex > 0) {
            for (let k = 0; k < distanceIndex; k++) {
              const a = (centeredSource + k) % sources.length;
              const b = (centeredSource + k + 1) % sources.length;
              offset +=
                (sources[a].aspect * currentSlotHeight(a) +
                  sources[b].aspect * currentSlotHeight(b)) /
                  2 +
                currentGap;
            }
          } else if (distanceIndex < 0) {
            for (let k = 0; k < -distanceIndex; k++) {
              const a = (((centeredSource - k) % sources.length) + sources.length) % sources.length;
              const b =
                (((centeredSource - k - 1) % sources.length) + sources.length) % sources.length;
              offset -=
                (sources[a].aspect * currentSlotHeight(a) +
                  sources[b].aspect * currentSlotHeight(b)) /
                  2 +
                currentGap;
            }
          }
          finalX = offset;
          const below = -H * 0.9;
          finalY = below + (y - below) * p;
        }

        item.mesh.visible = true;
        item.mesh.position.set(finalX, finalY, 0);
        item.mesh.scale.set(finalWidth, finalHeight, 1);

        const screenX = centerX + W / 2;
        const screenY = H / 2 - y;
        panelRects.push({
          left: screenX - drawWidth / 2,
          right: screenX + drawWidth / 2,
          top: screenY - drawHeight / 2,
          bottom: screenY + drawHeight / 2,
          poolIndex,
          sourceIndex,
          centerX,
        });

        if (Math.abs(centerX) < centeredDistance) {
          centeredDistance = Math.abs(centerX);
          centeredPanel = { sourceIndex, poolIndex, centerX };
        }
      });
    }

    const panelAt = (x: number, y: number) =>
      panelRects.find((r) => x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) || null;

    const canvas = renderer.domElement;
    const cursorEl = cursorEnabled ? cursorRef.current : null;
    if (cursorEl) {
      gsap.set(cursorEl, { xPercent: 20, yPercent: 30, scale: 0, autoAlpha: 0 });
    }
    const moveX = cursorEl ? gsap.quickTo(cursorEl, "x", { duration: 0.5, ease: "power3.out" }) : null;
    const moveY = cursorEl ? gsap.quickTo(cursorEl, "y", { duration: 0.5, ease: "power3.out" }) : null;
    let overPanel = false;

    function setView(visible: boolean) {
      if (entryActive || entrySettled) visible = false;
      canvas.style.cursor = visible ? "pointer" : "";
      if (visible === overPanel || !cursorEl) return;
      overPanel = visible;
      gsap.to(cursorEl, {
        scale: visible ? 1 : 0,
        autoAlpha: visible ? 1 : 0,
        duration: visible ? 0.35 : 0.25,
        ease: visible ? "power3.out" : "power3.in",
      });
    }

    function localPointer(event: PointerEvent | MouseEvent) {
      const rect = canvas.getBoundingClientRect();
      return { x: event.clientX - rect.left, y: event.clientY - rect.top };
    }

    let dragPointerId: number | null = null;
    let dragOriginX = 0;
    let dragOriginTarget = 0;
    let dragMoved = false;
    let suppressClick = false;

    function onWheel(event: WheelEvent) {
      event.preventDefault();
      if (focusState.active || entryActive || entrySettled) return;
      userInteracted = true;
      pendingFocus = null;
      target += (event.deltaY || event.deltaX) * cfg().wheelSensitivity;
      lastWheelAt = performance.now();
      snapArmed = true;
    }

    function onPointerDown(event: PointerEvent) {
      if (focusState.active || entryActive || entrySettled) return;
      if (event.pointerType === "mouse" && event.button !== 0) return;
      dragPointerId = event.pointerId;
      dragOriginX = event.clientX;
      dragOriginTarget = target;
      dragMoved = false;
      userInteracted = true;
      pendingFocus = null;
      canvas.setPointerCapture?.(event.pointerId);
    }

    function onPointerMove(event: PointerEvent) {
      const point = localPointer(event);
      if (moveX) moveX(point.x);
      if (moveY) moveY(point.y);

      if (dragPointerId === event.pointerId) {
        const dx = event.clientX - dragOriginX;
        if (Math.abs(dx) > 6) dragMoved = true;
        const touchMultiplier = event.pointerType !== "mouse" ? 2.5 : 1;
        target = dragOriginTarget - dx * cfg().wheelSensitivity * touchMultiplier;
        lastWheelAt = performance.now();
        snapArmed = true;
        setView(false);
        return;
      }

      if (focusState.active) {
        setView(false);
        return;
      }
      if (event.pointerType === "mouse") {
        setView(panelAt(point.x, point.y) !== null);
      }
    }

    function onPointerUp(event: PointerEvent) {
      if (dragPointerId !== event.pointerId) return;
      canvas.releasePointerCapture?.(event.pointerId);
      dragPointerId = null;
      if (dragMoved) {
        suppressClick = true;
        lastWheelAt = performance.now();
        snapArmed = true;
      }
    }

    function onPointerLeave() {
      if (dragPointerId !== null) return;
      setView(false);
    }

    function openFocus() {
      if (focusState.active || !centeredPanel) return;
      focusState.active = true;
      focusState.sourceIndex = centeredPanel.sourceIndex;
      focusState.poolIndex = centeredPanel.poolIndex;
      target = centerForIndex(nearestIndex(scroll));

      const focusX = lastCenterX[focusState.poolIndex] || 0;
      const others = pool
        .map((_, index) => ({ index, x: lastCenterX[index] }))
        .filter((item): item is { index: number; x: number } => item.index !== focusState.poolIndex && item.x !== undefined)
        .map((item) => ({ ...item, distance: Math.abs(item.x - focusX) }))
        .sort((a, b) => a.distance - b.distance);

      let rank = 0;
      let previousDistance = -1;
      const ranked = others.map((item) => {
        if (previousDistance >= 0 && item.distance - previousDistance > 1) rank++;
        previousDistance = item.distance;
        return { index: item.index, rank };
      });

      focusState.animation?.kill();
      const timeline = gsap.timeline();
      timeline.to(focusState, { lensFx: 0, duration: 0.85, ease: "power3.out" }, 0);
      const scaleState = { value: focusScale };
      timeline.to(
        scaleState,
        {
          value: cfg().focusScale,
          duration: 0.9,
          ease: "power3.out",
          onUpdate: () => {
            focusScale = scaleState.value;
          },
        },
        0
      );
      ranked.forEach((item) => {
        timeline.to(drop, { [item.index]: 1, duration: 0.7, ease: "power4.out" }, item.rank * 0.06);
      });
      focusState.animation = timeline;
      setView(false);
      setFocused(true);
    }

    function closeFocus() {
      if (!focusState.active) return;
      focusState.animation?.kill();
      setFocused(false);
      const focusX = lastCenterX[focusState.poolIndex] || 0;
      const others = pool
        .map((_, index) => ({ index, x: lastCenterX[index] }))
        .filter((item): item is { index: number; x: number } => item.x !== undefined && (drop[item.index] || 0) > 0)
        .map((item) => ({ ...item, distance: Math.abs(item.x - focusX) }))
        .sort((a, b) => b.distance - a.distance);

      const timeline = gsap.timeline({
        onComplete: () => {
          focusState.active = false;
          focusState.sourceIndex = -1;
        },
      });
      timeline.to(focusState, { lensFx: 1, duration: 0.68, ease: "power3.inOut" }, 0);
      const scaleState = { value: focusScale };
      timeline.to(
        scaleState,
        {
          value: 1,
          duration: 0.76,
          ease: "power3.out",
          onUpdate: () => {
            focusScale = scaleState.value;
          },
        },
        0
      );
      others.forEach((item, index) => {
        timeline.to(drop, { [item.index]: 0, duration: 0.6, ease: "power4.out" }, index * 0.035);
      });
      focusState.animation = timeline;
    }

    function onClick(event: MouseEvent) {
      if (suppressClick) {
        suppressClick = false;
        return;
      }
      if (focusState.active || entryActive || entrySettled) return;
      const point = localPointer(event);
      const hit = panelAt(point.x, point.y);
      if (!hit) return;
      if (centeredPanel && hit.poolIndex === centeredPanel.poolIndex) {
        openFocus();
        return;
      }
      userInteracted = true;
      target = centerForIndex(nearestIndex(scroll + hit.centerX));
      pendingFocus = { sourceIndex: hit.sourceIndex };
      setView(false);
    }

    function playEntry() {
      if (!entryEnabled) {
        setEntryDone(true);
        return;
      }
      entryTimeline?.kill();
      entry.fill(0);
      grow.fill(0);
      entryActive = true;
      entrySettled = false;
      focusState.lensFx = 0;
      setEntryDone(false);
      target = centerForIndex(nearestIndex(scroll));
      scroll = target;
      layout();

      const visible = lastCenterX
        .map((x, index) => (x === undefined ? -1 : index))
        .filter((index) => index >= 0);

      const timeline = gsap.timeline({ delay: 0.35 });
      const spread = 0.07 * Math.max(visible.length - 1, 1);
      let lastRiseEnd = 0;
      visible.forEach((index) => {
        const at = Math.random() * spread;
        lastRiseEnd = Math.max(lastRiseEnd, at + 1);
        timeline.to(entry, { [index]: 1, duration: 1, ease: "power3.out" }, at);
      });

      timeline.call(
        () => {
          entryActive = false;
          entrySettled = true;
        },
        undefined,
        lastRiseEnd
      );

      const center = centerSourceIndex(scroll);
      const middleRepeat = Math.floor(REPEATS / 2);
      const growList: Array<{ index: number; distanceRank: number }> = [];
      let maxRank = 0;
      for (let i = 0; i < sources.length; i++) {
        let distance = i - center;
        if (distance > sources.length / 2) distance -= sources.length;
        if (distance < -sources.length / 2) distance += sources.length;
        const distanceRank = Math.abs(distance);
        maxRank = Math.max(maxRank, distanceRank);
        growList.push({ index: middleRepeat * sources.length + i, distanceRank });
      }

      const growStart = lastRiseEnd + 0.2;
      let growEnd = growStart;
      timeline.to(focusState, { lensFx: 1, duration: 1.4, ease: "power2.inOut" }, growStart);
      growList.forEach((item) => {
        const rank = maxRank - item.distanceRank;
        const at = growStart + rank * 0.085;
        growEnd = Math.max(growEnd, at + 2.1);
        timeline.to(grow, { [item.index]: 1, duration: 2.1, ease: "expo.inOut" }, at);
      });
      timeline.call(
        () => {
          entrySettled = false;
          grow.fill(1);
          setEntryDone(true);
        },
        undefined,
        growEnd
      );
      entryTimeline = timeline;
    }

    canvas.addEventListener("wheel", onWheel, { passive: false });
    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerUp);
    canvas.addEventListener("pointerleave", onPointerLeave);
    canvas.addEventListener("click", onClick);

    let raf = 0;
    function renderFrame() {
      const values = cfg();
      renderer.setClearColor(new THREE.Color(values.background), 1);

      if (
        values.snap &&
        snapArmed &&
        !focusState.active &&
        Math.abs(target - scroll) < values.snapDistance &&
        performance.now() - lastWheelAt > values.snapDelay
      ) {
        target = centerForIndex(nearestIndex(target));
        snapArmed = false;
      }

      scroll += (target - scroll) * values.glide;
      const centerIndex = centerSourceIndex(scroll);
      if (centerIndex !== lastCenter) {
        lastCenter = centerIndex;
        setActive(centerIndex);
      }

      const speed = scroll - previousScroll;
      previousScroll = scroll;
      const normalized = Math.min(1, Math.abs(speed) / Math.max(1, values.speedShrink));
      const energyEase = normalized > scrollEnergy ? 0.25 : 0.06;
      scrollEnergy += (normalized - scrollEnergy) * energyEase;

      layout();

      if (pendingFocus && !focusState.active && Math.abs(target - scroll) < 0.5) {
        const pending = pendingFocus;
        pendingFocus = null;
        if (centeredPanel && centeredPanel.sourceIndex === pending.sourceIndex) {
          openFocus();
        }
      }

      lensUniforms.uCenter.value.set(values.lensX, values.lensY);
      lensUniforms.uSizeX.value = values.lensWidth;
      lensUniforms.uSizeY.value = values.lensHeight;
      lensUniforms.uShape.value = values.lensShape === "square" ? 1 : 0;
      lensUniforms.uRotation.value = (values.lensRotation * Math.PI) / 180;
      lensUniforms.uAspect.value = W / H;
      lensUniforms.uTime.value = performance.now() * 0.001;
      lensUniforms.uBlur.value = values.blur;
      lensUniforms.uGlow.value = values.glow;
      lensUniforms.uShimmer.value = values.shimmer ? 1 : 0;
      lensUniforms.uBlueColor.value.set(values.blueColor);

      const fx = focusState.lensFx;
      lensUniforms.uDispersion.value = values.dispersion * fx;
      lensUniforms.uBlueRing.value = values.blueRing * fx;
      lensUniforms.uRimLine.value = 1.4 * fx;
      lensUniforms.uZoom.value = values.zoom * fx;
      lensUniforms.uRimTangential.value = values.rimWave * fx;

      renderer.setRenderTarget(rt);
      renderer.render(scene, camera);
      renderer.setRenderTarget(null);
      renderer.render(lensScene, lensCamera);
    }

    function tick() {
      renderFrame();
      raf = requestAnimationFrame(tick);
    }

    tick();
    playEntry();

    function onResize() {
      if (!mount) return;
      W = Math.max(1, mount.clientWidth);
      H = Math.max(1, mount.clientHeight);
      renderer.setSize(W, H);
      camera.left = -W / 2;
      camera.right = W / 2;
      camera.top = H / 2;
      camera.bottom = -H / 2;
      camera.updateProjectionMatrix();
      rt.setSize(W * dpr, H * dpr);
      lensUniforms.uRes.value.set(W * dpr, H * dpr);
      recomputeTotal();
    }

    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(mount);

    const destroy = () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      canvas.removeEventListener("wheel", onWheel);
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerUp);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      canvas.removeEventListener("click", onClick);
      focusState.animation?.kill();
      entryTimeline?.kill();
      if (cursorEl) gsap.killTweensOf(cursorEl);
      renderer.dispose();
      rt.dispose();
      lensQuad.geometry.dispose();
      lensMaterial.dispose();
      pool.forEach((item) => {
        item.mesh.geometry.dispose();
        item.material.dispose();
      });
      sources.forEach((source) => source.texture?.dispose());
      renderer.domElement.remove();
    };

    const step = (dir: number) => {
      if (focusState.active || entryActive || entrySettled) return;
      userInteracted = true;
      pendingFocus = null;
      const currentNearest = nearestIndex(target);
      target = centerForIndex(currentNearest + dir);
      lastWheelAt = performance.now();
      snapArmed = true;
    };

    engineRef.current = { closeFocus, step, destroy };
    return () => {
      destroy();
      engineRef.current = null;
    };
  }, [slidesKey, cursorEnabled]);

  const current = merged.slides[active] || merged.slides[0];

  if (initError) {
    const prevIdx = (active - 1 + merged.slides.length) % merged.slides.length;
    const nextIdx = (active + 1) % merged.slides.length;
    const prevSlide = merged.slides[prevIdx];
    const nextSlide = merged.slides[nextIdx];

    return (
      <div id="creatives" className="w-full flex flex-col gap-4 px-[20px] md:px-[30px] max-w-[1296px] mx-auto">
        <div className="flex items-center justify-between gap-3">
          <span className="text-[14px] font-semibold tracking-[-0.5px] uppercase text-[#08330d]">
            [ GRAPHIC DESIGN &amp; SOCIAL MEDIA CREATIVES ]
          </span>
          {current && (
            <a
              href={current.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[13px] font-semibold uppercase tracking-[-0.3px] text-[#08330d] hover:text-[#7ae559] transition-colors"
            >
              VIEW {current.client} <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          <button
            type="button"
            onClick={() => setActive(prevIdx)}
            className="hidden lg:flex lg:col-span-3 relative overflow-hidden bg-[#08330d] text-left group cursor-pointer h-[440px] opacity-75 hover:opacity-100 transition-opacity"
          >
            <Image
              src={prevSlide.image}
              alt={prevSlide.client}
              fill
              sizes="(max-width: 640px) 100vw, 33vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
            <div className="relative z-10 mt-auto p-5">
              <span className="text-[11px] font-semibold uppercase text-[#7ae559]">← PREV</span>
              <h4 className="font-display text-[28px] leading-[1.1] uppercase text-white mt-1">
                {prevSlide.client}
              </h4>
            </div>
          </button>

          <div className="lg:col-span-6 relative h-[380px] md:h-[440px] overflow-hidden bg-[#08330d]">
            <Image
              src={current.image}
              alt={current.client}
              fill
              sizes="(max-width: 640px) 100vw, 50vw"
              className="object-cover transition-all duration-500"
              style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#08330d]/90 via-black/20 to-black/30" />
            {/* Liquid Glass CSS Lens */}
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] h-[260px] md:w-[320px] md:h-[320px] rounded-full border border-[#7ae559]/60 backdrop-blur-[2px] shadow-[0_0_40px_rgba(122,229,89,0.28)]"
              style={{ background: "radial-gradient(circle, rgba(255,255,255,0.08) 0%, rgba(122,229,89,0.06) 100%)" }}
            />
            <div className="relative z-10 flex items-center justify-between p-5">
              <span
                style={{ backgroundColor: current.accent }}
                className="px-3 py-1.5 text-[12px] font-semibold uppercase text-black"
              >
                {String(active + 1).padStart(2, "0")}/{String(merged.slides.length).padStart(2, "0")} — {current.category}
              </span>
            </div>
            <div className="absolute inset-x-0 bottom-0 z-10 p-5">
              <p className="text-[#7ae559] text-[13px] font-semibold uppercase">{current.title}</p>
              <h3 className="font-display text-[38px] md:text-[48px] leading-[0.95] uppercase text-white">
                {current.client}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setActive(nextIdx)}
            className="hidden lg:flex lg:col-span-3 relative overflow-hidden bg-[#08330d] text-left group cursor-pointer h-[440px] opacity-75 hover:opacity-100 transition-opacity"
          >
            <Image
              src={nextSlide.image}
              alt={nextSlide.client}
              fill
              sizes="(max-width: 640px) 100vw, 33vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
            <div className="relative z-10 mt-auto p-5">
              <span className="text-[11px] font-semibold uppercase text-[#7ae559]">NEXT →</span>
              <h4 className="font-display text-[28px] leading-[1.1] uppercase text-white mt-1">
                {nextSlide.client}
              </h4>
            </div>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div id="creatives" className="w-full flex flex-col gap-3">
      <div className="px-[20px] md:px-[30px] max-w-[1296px] w-full mx-auto flex items-center justify-between gap-3">
        <span className="text-[12px] sm:text-[14px] font-semibold tracking-[-0.5px] uppercase text-[#08330d]">
          [ GRAPHIC DESIGN &amp; SOCIAL MEDIA CREATIVES ]
        </span>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => engineRef.current?.step(-1)}
            aria-label="Previous creative"
            className="w-9 h-9 bg-[#08330d] text-white flex items-center justify-center hover:bg-[#7ae559] hover:text-black transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => engineRef.current?.step(1)}
            aria-label="Next creative"
            className="w-9 h-9 bg-[#08330d] text-white flex items-center justify-center hover:bg-[#7ae559] hover:text-black transition-colors cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
          {current && (
            <a
              href={current.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1 text-[13px] font-semibold uppercase tracking-[-0.3px] text-[#08330d] hover:text-[#7ae559] transition-colors ml-2"
            >
              VIEW {current.client} <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>

      {/* Full-Bleed Liquid Glass Carousel Stage */}
      <div
        className="relative w-full h-[380px] sm:h-[460px] md:h-[600px] xl:h-[680px] overflow-hidden select-none"
        style={{ background: merged.background, color: merged.foreground, touchAction: "pan-y" }}
      >
        <div ref={mountRef} className="absolute inset-0" style={{ touchAction: "pan-y" }} />

        {merged.showLabels && current && (
          <div
            className="absolute top-[8%] left-1/2 w-[min(92vw,520px)] text-center pointer-events-none px-3 transition-all duration-500"
            style={{
              transform: `translate(-50%, ${focused ? "-3vh" : "0"})`,
              opacity: entryDone ? 1 : 0,
              mixBlendMode: "exclusion",
              color: "white",
            }}
          >
            <div className="text-[16px] font-semibold uppercase tracking-[-0.5px]">
              {current.client}
            </div>
            <div className="text-[14px] font-normal uppercase tracking-[-0.4px] opacity-85">
              {current.title}
            </div>
          </div>
        )}

        {merged.showLabels && (
          <div
            className="absolute bottom-[8%] left-1/2 -translate-x-1/2 pointer-events-none text-[15px] font-medium tracking-[-0.4px] transition-opacity duration-400"
            style={{
              opacity: entryDone && !focused ? 1 : 0,
              mixBlendMode: "exclusion",
              color: "white",
            }}
          >
            {String(active + 1).padStart(2, "0")}/
            {String(Math.max(merged.slides.length, 3)).padStart(2, "0")}
          </div>
        )}

        {cursorEnabled && (
          <div
            ref={cursorRef}
            className="absolute top-0 left-0 z-[4] pointer-events-none whitespace-nowrap text-[14px] font-medium uppercase tracking-[-0.3px]"
            style={{ mixBlendMode: "exclusion", color: "white", willChange: "transform" }}
          >
            View
          </div>
        )}

        <button
          type="button"
          aria-label="Close focused creative"
          onClick={() => engineRef.current?.closeFocus()}
          className="absolute top-[4%] right-[4%] z-[5] bg-transparent border-0 text-white text-[16px] font-medium uppercase tracking-[-0.4px] cursor-pointer transition-opacity duration-300"
          style={{
            opacity: focused ? 1 : 0,
            pointerEvents: focused ? "auto" : "none",
            mixBlendMode: "exclusion",
          }}
        >
          Close
        </button>
      </div>
    </div>
  );
}
