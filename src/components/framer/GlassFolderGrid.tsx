"use client";

import GlassFolder from "@/components/framer/GlassFolder";
import { PORTFOLIO_PROJECTS } from "@/data/digiroots";

const WEB_PROJECTS = PORTFOLIO_PROJECTS.filter(
  (project) => project.slug !== "bespoke-brand-campaigns"
);

/**
 * Branded fallback for MagicEye 3D: /work/magiceye-3d.png is a captured
 * black "LOADING EXPERIENCE 2%" screen, and /logos/magiceye-3d.svg is a
 * stock Vite logo, so neither can be shown. This inline SVG (brand forest
 * + lime) fills the folder card until a real screenshot replaces the PNG.
 */
const MAGICEYE_FALLBACK =
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="520" viewBox="0 0 800 520">` +
      `<rect width="800" height="520" fill="#08330d"/>` +
      `<rect x="48" y="48" width="704" height="424" fill="none" stroke="#7ae559" stroke-width="3" opacity="0.55"/><circle cx="660" cy="96" r="150" fill="#7ae559" opacity="0.22"/>` +
      `<circle cx="120" cy="440" r="110" fill="#d5ebd3" opacity="0.18"/>` +
      `<circle cx="400" cy="196" r="54" fill="none" stroke="#7ae559" stroke-width="10"/>` +
      `<circle cx="400" cy="196" r="16" fill="#7ae559"/>` +
      `<text x="400" y="330" text-anchor="middle" font-family="Arial, sans-serif" font-size="58" font-weight="700" letter-spacing="2" fill="#ffffff">MAGICEYE 3D</text>` +
      `<text x="400" y="378" text-anchor="middle" font-family="Arial, sans-serif" font-size="21" font-weight="600" letter-spacing="4" fill="#d5ebd3">INTERACTIVE 3D VISUALIZATION</text>` +
      `</svg>`
  );

function projectImage(slug: string, image: string) {
  return slug === "magiceye-3d" ? MAGICEYE_FALLBACK : image;
}

/**
 * Balanced rows for 5 folders at every breakpoint: 2-up on sm/lg with the
 * last folder centred, 3-up on xl with the final pair centred — no lone
 * card stranded against an empty column.
 */
function cellClass(index: number, total: number) {
  const base = "relative h-[300px] sm:h-[330px] md:h-[350px] overflow-hidden";
  if (total !== 5) return base;
  if (index === 4)
    return `${base} sm:col-span-2 sm:mx-auto sm:w-full sm:max-w-[520px] xl:col-span-2 xl:col-start-4 xl:mx-0 xl:max-w-none`;
  if (index === 3) return `${base} xl:col-span-2 xl:col-start-2`;
  return `${base} xl:col-span-2`;
}

export function GlassFolderGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-6 gap-x-6 xl:gap-x-8 gap-y-6 md:gap-y-8 items-start">
      {WEB_PROJECTS.map((project, index) => (
        <div key={project.slug} className={cellClass(index, WEB_PROJECTS.length)}>
          <GlassFolder
            mode="peek"
            theme="light"
            title={project.title}
            count={1}
            suffix="LIVE SITE"
            hoverPeek
            showButton
            showLabel
            newTab
            link={project.url}
            items={[
              {
                image: projectImage(project.slug, project.image),
                label: project.title,
                link: project.url,
              },
            ]}
            folder={{
              scale: 0.99,
              radius: 6,
              /* Sharper, less washed-out glass: blur 16 -> 6 and a much
                 lighter sage tint so the preview keeps its contrast. */
              blur: 0,
              tint: "rgba(213, 235, 211, 0.02)",
              cardRatio: 0.62,
              spread: 0.35,
            }}
            spring={{ stiffness: 260, damping: 28, stagger: 38 }}
            customColors
            colors={{
              text: "#08330d",
              muted: "#2f332f",
              button: "#08330d",
              icon: "#ffffff",
            }}
          />
        </div>
      ))}
    </div>
  );
}
