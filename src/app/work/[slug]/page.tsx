import Link from "next/link";
import Image from "next/image";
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
      <div id="top" className="min-h-screen bg-white text-black">
        <Navbar />
        <main className="flex items-center justify-center min-h-screen">
          <p className="text-[20px] uppercase text-[#08330d]">PROJECT NOT FOUND</p>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div id="top" className="min-h-screen bg-white text-black">
      <Navbar />

      <main>
        <section className="w-full px-[20px] md:px-[30px] pt-[140px] pb-[147px]">
          <div className="max-w-[1296px] mx-auto">
            <div className="relative h-[628px] sm:h-[793px] overflow-hidden bg-[#f2f7f2] mb-12">
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover"
                style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
              />
            </div>
            <p className="text-[14px] font-semibold leading-[23.8px] tracking-[-0.5px] uppercase text-[#08330d] mb-4">
              [{project.tags.join(", ")}]
            </p>
            <h1 className="font-display text-[92px] leading-[0.95] tracking-[-2px] uppercase text-black mb-8">
              {project.title}
            </h1>
            <p className="text-[20px] font-medium leading-[34px] tracking-[-0.5px] uppercase text-black max-w-[720px] mb-12">
              {project.subtitle}
            </p>
            <div className="flex flex-wrap gap-4 mb-12">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-2 border border-black text-[14px] font-medium tracking-[-0.4px] uppercase text-black"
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
                className="w-full sm:w-auto h-[52px] bg-[#08330d] text-white px-[22px] inline-flex items-center justify-center gap-[6px] text-[16px] font-semibold tracking-[-0.5px] uppercase hover:bg-[#7ae559] hover:text-black transition-colors duration-300"
              >
                VISIT LIVE SITE
              </a>
              <Link href="/work" className="text-[16px] font-medium tracking-[-0.4px] uppercase text-[#2f332f] hover:text-[#08330d] transition-colors">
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
