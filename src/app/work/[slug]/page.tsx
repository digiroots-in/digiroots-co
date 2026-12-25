import Link from "next/link";
import { GradientTransition } from "@/components/GradientTransition";
import { TONES } from "@/components/tones";
import { ProjectVideo } from "@/components/ProjectVideo";
import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PORTFOLIO_PROJECTS } from "@/data/digiroots";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PORTFOLIO_PROJECTS.find((p) => p.slug === slug);
  if (!project) {
    return {
      title: "Project Not Found — Digiroots",
      description: "The requested project could not be found.",
    };
  }
  return {
    title: `${project.title} — Digiroots | Portfolio`,
    description: project.subtitle,
  };
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PORTFOLIO_PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div id="top" className="min-h-screen bg-paper text-ink">
        <Navbar />
        <main className="flex items-center justify-center min-h-screen">
          <p className="text-[20px] uppercase text-pine-800">PROJECT NOT FOUND</p>
        </main>
        <GradientTransition from={TONES.paper} to={TONES.ink} glow={TONES.sage300} />
      <Footer />
      </div>
    );
  }

  return (
    <div id="top" className="min-h-screen bg-paper text-ink">
      <Navbar />

      <main>
        <section className="page-shell w-full page-top section-y">
          <div className="page-container">
            <ProjectVideo src={project.video} poster={project.poster ?? project.image} title={project.title} className="mb-12 md:aspect-[16/9]" />
            <p className="text-[14px] font-semibold leading-[23.8px] tracking-[-0.5px] uppercase text-pine-800 mb-4">
              [{project.tags.join(", ")}]
            </p>
            <h1 className="display-2 text-ink mb-8">
              {project.title}
            </h1>
            <p className="text-[20px] font-medium leading-[34px] tracking-[-0.5px] uppercase text-ink max-w-[720px] mb-12">
              {project.subtitle}
            </p>
            <div className="flex flex-wrap gap-4 mb-12">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="pill pill-sage"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary w-full sm:w-auto h-[52px] text-[16px]"
              >
                VISIT LIVE SITE
              </a>
              <Link href="/work" className="text-[16px] font-medium tracking-[-0.4px] uppercase text-pine-950 hover:text-pine-800 transition-colors">
                ← BACK TO WORK
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
