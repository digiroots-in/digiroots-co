import Link from "next/link";
import { GradientTransition } from "@/components/GradientTransition";
import { TONES } from "@/components/tones";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PORTFOLIO_PROJECTS } from "@/data/digiroots";
import { ProjectVideo } from "@/components/ProjectVideo";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = pageMetadata({ title: "Our Work — Websites & Brands by Digiroots, Kolhapur", description: "Selected Digiroots work: websites, branding and social media for APS Translines, Kodoli Merchant, Hotel Mai Marathi, Adarsh Institute and more.", path: "/work" });

export default function WorkPage() {
  const webProjects = PORTFOLIO_PROJECTS.filter(
    (project) => project.slug !== "bespoke-brand-campaigns"
  );

  return (
    <div id="top" className="min-h-screen bg-paper text-ink">
      <Navbar />

      <main>
        <section className="page-shell w-full page-top section-y flex flex-col gap-12 md:gap-16">
          <div className="page-container flex flex-col gap-4">
            <p className="text-[14px] font-semibold leading-[23.8px] tracking-[-0.5px] uppercase text-pine-800">
              [ SELECTED WORK ]
            </p>
            <h1 className="display-1 text-ink m-0">
              WE DO GREAT WORK
            </h1>
            <p className="eyebrow">[ WEBSITES, BRANDS &amp; SOCIAL SYSTEMS ]</p>
          </div>

          <div className="page-container grid grid-cols-1 sm:grid-cols-2 gap-10 lg:gap-[72px]">
            {webProjects.map((project) => (
              <article key={project.slug} className="flex flex-col gap-4">
                <Link href={`/work/${project.slug}`} aria-label={`${project.title} — view project`}>
                  <ProjectVideo
                    src={project.video}
                    poster={project.poster ?? project.image}
                    title={project.title}
                  />
                </Link>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <h2 className="display-4 text-ink m-0">
                    <Link href={`/work/${project.slug}`} className="hover:text-pine-800 transition-colors">
                      {project.title}
                    </Link>
                  </h2>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pill pill-soft shrink-0 hover:bg-lime-500 transition-colors"
                  >
                    Visit live site <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
                <p className="text-[16px] font-normal leading-[27.2px] tracking-[-0.5px] uppercase text-pine-950 m-0">
                  {project.subtitle}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="pill pill-sage">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
            <Link href="/contact" className="group flex flex-col justify-between gap-6 bg-pine-900 text-paper p-8 md:p-10" data-cursor-theme="dark">
              <span className="eyebrow eyebrow-on-dark">[ YOUR BRAND NEXT ]</span>
              <span className="display-3 leading-[1.05]">LET’S BUILD YOURS</span>
              <span className="btn btn-lime w-fit">START A PROJECT →</span>
            </Link>
          </div>


        </section>
      </main>

      <GradientTransition from={TONES.paper} to={TONES.ink} glow={TONES.sage300} />
      <Footer />
    </div>
  );
}
