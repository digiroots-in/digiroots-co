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
    <div id="top" className="min-h-screen bg-white text-black">
      <Navbar />

      <main>
        <section className="w-full px-[20px] md:px-[30px] pt-[140px] xl:pt-[194px] pb-[42px] flex flex-col gap-20">
          <div className="px-[20px] md:px-[30px] max-w-[1296px] w-full mx-auto flex flex-col gap-4">
            <p className="text-[14px] font-semibold leading-[23.8px] tracking-[-0.5px] uppercase text-[#08330d]">
              [ SELECTED WORK ]
            </p>
            <h1 className="font-display text-[194px] xl:text-[250px] leading-[0.95] tracking-[-2px] uppercase text-black m-0">
              WE DO GREAT WORK
            </h1>
            <a
              href="#all-works"
              className="inline-flex items-center gap-1 text-[18px] font-medium leading-[30.6px] tracking-[-0.4px] uppercase text-black hover:text-[#08330d] transition-colors duration-300"
            >
              SEE ALL WORKS
            </a>
          </div>

          <div className="px-[20px] md:px-[30px] max-w-[1296px] w-full mx-auto grid grid-cols-1 sm:grid-cols-2 gap-72">
            {webProjects.map((project) => (
              <Link
                key={project.slug}
                href={`/work/${project.slug}`}
                className="flex flex-col gap-4"
              >
                <div className="relative h-[628px] sm:h-[793px] overflow-hidden rounded-none bg-[#f2f7f2]">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover"
                    style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
                  />
                </div>
                <h3 className="font-display text-[40px] leading-[1.1] tracking-[-0.5px] uppercase text-black m-0">
                  {project.title}
                </h3>
                <p className="text-[16px] font-normal leading-[27.2px] tracking-[-0.5px] uppercase text-[#2f332f] m-0">
                  {project.subtitle}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[16px] font-medium tracking-[-0.5px] uppercase text-black"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>

          <div
            id="all-works"
            className="px-[20px] md:px-[30px] max-w-[1296px] w-full mx-auto flex justify-end"
          >
            <a
              href="#all-works"
              className="text-[18px] font-medium leading-[30.6px] tracking-[-0.4px] uppercase text-black hover:text-[#08330d] transition-colors duration-300"
            >
              [ SEE ALL WORKS ]
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
