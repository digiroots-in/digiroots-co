import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PORTFOLIO_PROJECTS } from "@/data/digiroots";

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
              <Link
                key={project.slug}
                href={`/work/${project.slug}`}
                className="flex flex-col gap-4"
              >
                <div className="relative aspect-[628/793] overflow-hidden rounded-none bg-mint-100">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover"
                    style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
                  />
                </div>
                <h3 className="display-4 text-ink m-0">
                  {project.title}
                </h3>
                <p className="text-[16px] font-normal leading-[27.2px] tracking-[-0.5px] uppercase text-pine-950 m-0">
                  {project.subtitle}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="pill pill-soft"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
            <Link href="/contact" className="group flex flex-col justify-between gap-6 bg-pine-900 text-paper p-8 md:p-10" data-cursor-theme="dark">
              <span className="eyebrow eyebrow-on-dark">[ YOUR BRAND NEXT ]</span>
              <span className="display-3 leading-[1.05]">LET’S BUILD YOURS</span>
              <span className="btn btn-lime w-fit">START A PROJECT →</span>
            </Link>
          </div>


        </section>
      </main>

      <Footer />
    </div>
  );
}
