"use client";

import GlassFolder from "@/components/framer/GlassFolder";
import { PORTFOLIO_PROJECTS } from "@/data/digiroots";

const WEB_PROJECTS = PORTFOLIO_PROJECTS.filter(
  (project) => project.slug !== "bespoke-brand-campaigns"
);

export function GlassFolderGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-6 xl:gap-x-8 gap-y-2">
      {WEB_PROJECTS.map((project) => (
        <div
          key={project.slug}
          className="relative h-[300px] sm:h-[330px] md:h-[360px]"
        >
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
              { image: project.image, label: project.title, link: project.url },
            ]}
            folder={{
              scale: 0.94,
              radius: 6,
              blur: 16,
              tint: "rgba(213, 235, 211, 0.3)",
              cardRatio: 0.68,
              spread: 1,
            }}
            spring={{ stiffness: 320, damping: 24, stagger: 38 }}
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