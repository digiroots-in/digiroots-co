"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/framer/Reveal";
import { ProjectVideo } from "@/components/ProjectVideo";
import { PORTFOLIO_PROJECTS } from "@/data/digiroots";

export function WebProjectsSection() {
  const webProjects = PORTFOLIO_PROJECTS.filter(
    (project) => project.slug !== "bespoke-brand-campaigns",
  );

  return (
    <section id="web-projects" className="page-shell w-full bg-paper section-y-sm">
      <div className="page-container flex flex-col gap-6 md:gap-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div className="flex min-w-0 flex-col gap-3">
              <p className="m-0 text-[13px] md:text-[14px] font-semibold leading-[22px] md:leading-[23.8px] tracking-[-0.5px] uppercase text-pine-800">
                [ BUILT, LAUNCHED &amp; LIVE ]
              </p>
              <h2 className="m-0 display-2 text-ink">
                WEB PROJECTS
              </h2>
            </div>
            <span className="hidden shrink-0 pt-1 text-right text-[13px] font-semibold leading-[22px] tracking-[-0.4px] uppercase text-pine-950 md:inline">
              [ REAL SITES, SCROLLING LIVE — CLICK TO OPEN ]
            </span>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-x-[72px] lg:gap-y-14">
          {webProjects.map((project, i) => (
            <article
              key={project.slug}
              className={`flex flex-col gap-4 ${i === webProjects.length - 1 ? "md:col-span-2" : ""}`}
            >
              <Link href={`/work/${project.slug}`} aria-label={`${project.title} — view project`}>
                <ProjectVideo
                  src={project.video}
                  poster={project.poster ?? project.image}
                  title={project.title}
                  className={i === webProjects.length - 1 ? "md:aspect-[21/9]" : ""}
                />
              </Link>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex min-w-0 flex-col gap-1">
                  <h3 className="display-4 text-ink m-0">
                    <Link href={`/work/${project.slug}`} className="hover:text-pine-800 transition-colors">
                      {project.title}
                    </Link>
                  </h3>
                  <p className="text-[14px] font-normal leading-[23.8px] tracking-[-0.5px] uppercase text-pine-950 m-0">
                    {project.subtitle}
                  </p>
                </div>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill pill-soft shrink-0 hover:bg-lime-500 transition-colors"
                >
                  Visit live site <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="pill pill-sage">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
