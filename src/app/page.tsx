import React from "react";
import { ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HireUsForm } from "@/components/HireUsForm";
import { SplayCarouselClient } from "@/components/framer/SplayCarouselClient";
import { GlassFolderGrid } from "@/components/framer/GlassFolderGrid";
import { TextRevealOnScroll } from "@/components/framer/TextRevealOnScroll";
import { FeatureRibbonCards } from "@/components/framer/FeatureRibbonCards";
import { Logo3DCarousel } from "@/components/framer/Logo3DCarousel";
import {
  CLIENT_WORKS,
  GRAPHIC_CREATIVES,
  SERVICES_RIBBON,
  TESTIMONIALS,
} from "@/data/digiroots";

export default function HomePage() {
  const instagramClients = CLIENT_WORKS.filter((c) =>
    c.instagramUrl.includes("instagram.com")
  );

  return (
    <div id="top" className="min-h-screen bg-white text-black">
      <Navbar />

      <main>
        {/* 1. HERO SECTION + SPLAY GRAPHIC DESIGN CAROUSEL */}
        <section className="w-full pt-[104px] md:pt-[140px] xl:pt-[126px] pb-[32px] md:pb-[42px] flex flex-col gap-[16px] md:gap-[20px]">
          <div className="px-[20px] md:px-[30px] max-w-[1296px] w-full mx-auto flex flex-col gap-3 md:gap-4">
            <p className="text-[13px] md:text-[14px] font-semibold leading-[22px] md:leading-[23.8px] tracking-[-0.5px] uppercase text-[#08330d]">
              [ ITS CREATIVITY &amp; CONSISTENCY ]
            </p>

            {/* Primary Display Row: DIGIROOTS + BRAND STRATEGY badge */}
            <div className="flex flex-wrap items-center gap-3 md:gap-8">
              <h1 className="font-display text-[58px] sm:text-[76px] md:text-[100px] xl:text-[250px] leading-[0.95] md:leading-[1] tracking-[-1.5px] md:tracking-[-2px] uppercase text-black m-0">
                DIGIROOTS
              </h1>
              <span className="inline-flex items-center justify-center bg-[#7ae559] text-[#08330d] px-3.5 py-2.5 md:w-[138px] md:h-[65px] text-[12px] md:text-[15px] font-semibold leading-tight tracking-[-0.5px] uppercase text-center">
                BRAND STRATEGY
              </span>
            </div>
          </div>

          {/* Splay WebGL Carousel — Graphic Design & Social Media Creatives (Autoplay) */}
          <SplayCarouselClient slides={GRAPHIC_CREATIVES} />

          {/* Hero Closing Eyebrow */}
          <div className="px-[20px] md:px-[30px] max-w-[1296px] w-full mx-auto">
            <p className="text-[13px] md:text-[14px] font-semibold leading-[22px] md:leading-[23.8px] tracking-[-0.5px] uppercase text-[#08330d]">
              [ MARKETING ISN’T MAGIC ]
            </p>
          </div>
        </section>

        {/* 1B. WEB PROJECTS — GLASS FOLDER SHOWCASE (ONE FOLDER PER PROJECT) */}
        <section
          id="web-projects"
          className="w-full bg-white px-[20px] md:px-[30px] pt-[56px] md:pt-[80px] pb-[32px] md:pb-[48px]"
        >
          <div className="max-w-[1296px] mx-auto flex flex-col gap-10 md:gap-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="flex flex-col gap-3">
                <p className="text-[13px] md:text-[14px] font-semibold leading-[22px] md:leading-[23.8px] tracking-[-0.5px] uppercase text-[#08330d]">
                  [ BUILT, LAUNCHED &amp; LIVE ]
                </p>
                <h2 className="font-display text-[40px] md:text-[48px] xl:text-[92px] leading-[1] tracking-[normal] md:tracking-[-1px] xl:tracking-[-2px] uppercase text-black">
                  WEB PROJECTS
                </h2>
              </div>
              <span className="text-[13px] font-semibold tracking-[-0.4px] uppercase text-[#2f332f] hidden md:inline">
                [ HOVER A FOLDER TO PEEK — CLICK TO VISIT ]
              </span>
            </div>

            <GlassFolderGrid />
          </div>
        </section>

        {/* 2. CLIENT 3D LOGO CAROUSEL + INSTAGRAM CLIENT DIRECTORY */}
        <section
          id="clients"
          className="w-full bg-white py-[48px]"
        >
          <div className="px-[20px] md:px-[30px] max-w-[1296px] mx-auto mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span className="text-[14px] font-semibold tracking-[-0.5px] uppercase text-[#2f332f]">
              [ TRUSTED BY GROWING BRANDS &amp; ENTERPRISES ]
            </span>
            <span className="text-[14px] font-semibold tracking-[-0.5px] uppercase text-[#08330d]">
              11+ ACTIVE PARTNERS
            </span>
          </div>

          <Logo3DCarousel items={CLIENT_WORKS} speed={44} maxBlur={3.5} height={124} />

          {/* Accessible Clickable Client Pills */}
          <div className="px-[20px] md:px-[30px] max-w-[1296px] mx-auto mt-6 flex flex-wrap gap-2">
            {instagramClients.map((client) => (
              <a
                key={client.name}
                href={client.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#f2f7f2] hover:bg-[#7ae559] text-black text-[12px] font-semibold uppercase tracking-[-0.3px] transition-colors duration-300"
              >
                <span>{client.name}</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ))}
          </div>
        </section>

        {/* 3. TESTIMONIALS STRIP */}
        <section className="w-full bg-white px-[20px] md:px-[30px] pt-[80px] md:pt-[120px] pb-[48.5px]">
          <div className="max-w-[1296px] mx-auto flex flex-col gap-10">
            <p className="text-[14px] font-semibold leading-[23.8px] tracking-[-0.5px] uppercase text-[#08330d]">
              ❤️ “BY 50K+ CREATORS &amp; BRANDS”
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
              {TESTIMONIALS.map((t) => (
                <div
                  key={t.author}
                  className="flex flex-col gap-4 pt-2"
                >
                  <p className="text-[20px] font-medium leading-[34px] tracking-[-0.5px] uppercase text-black">
                    “{t.quote}”
                  </p>
                  <div className="flex items-center gap-3 text-[14px] leading-[23.8px] tracking-[-0.5px] uppercase">
                    <span className="font-semibold text-[#08330d]">{t.author}</span>
                    <span className="text-[#2f332f]">/ {t.role}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. CONTENT STATEMENT WITH TEXT REVEAL ON SCROLL */}
        <section
          id="about"
          className="w-full bg-white px-[20px] md:px-[30px] py-[48px]"
        >
          <div className="max-w-[1296px] mx-auto flex justify-center">
            <TextRevealOnScroll
              text="[ WE BLEND CREATIVITY, STRATEGY AND TECHNOLOGY TO HELP BRANDS GROW ONLINE ]"
              mutedColor="rgba(47, 51, 47, 0.22)"
              primaryColor="#08330d"
              className="text-center max-w-[920px] text-[20px] md:text-[26px] font-semibold leading-[34px] md:leading-[40px] tracking-[-0.5px] uppercase"
            />
          </div>
        </section>

        {/* 5. SERVICES SECTION — FEATURE RIBBON CARDS */}
        <section
          id="services"
          className="w-full bg-white px-[20px] md:px-[30px] pt-[48px] pb-[80px] md:pb-[114px]"
        >
          <div className="max-w-[1296px] mx-auto flex flex-col gap-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="flex flex-col gap-3">
                <p className="text-[14px] font-semibold leading-[23.8px] tracking-[-0.5px] uppercase text-[#08330d]">
                  TOGETHER, WE TRANSFORM
                </p>
                <h2 className="font-display text-[40px] md:text-[48px] xl:text-[92px] leading-[1] tracking-[normal] md:tracking-[-1px] xl:tracking-[-2px] uppercase text-black max-w-[1000px]">
                  OUR SERVICES
                </h2>
              </div>
              <span className="text-[13px] font-semibold tracking-[-0.4px] uppercase text-[#2f332f] hidden md:inline">
                [ HOVER OR FOCUS A CARD TO EXPAND ]
              </span>
            </div>

            <FeatureRibbonCards items={SERVICES_RIBBON} />
          </div>
        </section>

        {/* 6. HIRE US — LEAD CAPTURE FORM (BEFORE FOOTER) */}
        <HireUsForm />
      </main>

      <Footer />
    </div>
  );
}
