import React from "react";
import Link from "next/link";
import { SITE_PHONE_DISPLAY, SITE_PHONE_TEL, WHATSAPP_URL, INSTAGRAM_URL, GBP_URL } from "@/lib/seo";
import { ArrowUpRight } from "lucide-react";
import { DigirootsLogo } from "./DigirootsLogo";
import { LazyFooterGame } from "./LazyBelowFold";

const EYEBROW_CLASS =
  "mb-1 block text-[13px] font-semibold uppercase tracking-[0.08em] text-[#7ae559]";
const LINK_CLASS =
  "melyn-link text-[15px] font-medium uppercase tracking-[-0.5px] text-white hover:text-[#7ae559]";
const LINK_ICON_CLASS = `${LINK_CLASS} inline-flex items-center gap-1`;

export function Footer() {
  return (
    <footer
      id="contact"
      data-cursor-theme="dark"
      className="page-shell relative overflow-hidden w-full bg-[#08330d] text-white pt-8 md:pt-10 pb-7"
    >
      <div className="page-container flex flex-col gap-10">
        {/*
          Fruit Ninja stays, but as a dimmed background layer: the canvas
          is forced behind the content (z-0 vs z-20 below), softened so
          fruit never visually covers the wordmark or links, and it never
          takes pointer events. The HUD toggle stays clickable.
        */}
        <div className="pointer-events-none [&_canvas]:z-0 [&_canvas]:!top-auto [&_canvas]:!bottom-0 [&_canvas]:!h-[180px] [&_canvas]:opacity-[0.10] [&_canvas]:saturate-50 [mask-image:linear-gradient(to_bottom,transparent,black_55%)] [&_button]:pointer-events-auto">
          <LazyFooterGame />
        </div>

        {/* Top Row: Oversized Logo + location line + CTA Block */}
        <div className="relative z-20 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="shrink-0">
            <DigirootsLogo variant="light" size="footer" />
          </div>

          <p className="m-0 hidden pb-3 text-center text-[13px] font-semibold uppercase tracking-[-0.4px] text-[#d5ebd3] xl:block">
            [ KOLHAPUR / PUNE / REMOTE ]
          </p>

          <div className="flex shrink-0 flex-col items-start gap-5 lg:items-end">
            <h3 className="m-0 max-w-[460px] font-display text-[36px] md:text-[40px] lg:text-[48px] leading-[1.15] tracking-[-0.5px] uppercase text-white lg:text-right">
              LET’S CREATE SOMETHING BEAUTIFUL
            </h3>
            <a
              href="mailto:hello@digiroots.co"
              className="w-[144px] h-[44px] bg-[#7ae559] text-black px-[22px] inline-flex items-center justify-center gap-[6px] text-[16px] font-semibold tracking-[-0.5px] uppercase hover:bg-white transition-colors duration-300"
            >
              HIRE US <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Middle Row: 4 balanced navigation columns */}
        <div className="relative z-20 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col items-start gap-3">
            <span className={EYEBROW_CLASS}>COMPANY</span>
            <Link href="/work" className={LINK_CLASS}>CREATIVES</Link>
            <Link href="/about" className={LINK_CLASS}>ABOUT US</Link>
            <Link href="/service" className={LINK_CLASS}>SERVICES</Link>
            <Link href="/work" className={LINK_CLASS}>SELECTED WORK</Link>
            <Link href="/blog" className={LINK_CLASS}>BLOG</Link>
          </div>

          <div className="flex flex-col items-start gap-3">
            <span className={EYEBROW_CLASS}>SERVICES</span>
            <Link href="/digital-marketing-agency-kolhapur" className={LINK_CLASS}>
              DIGITAL MARKETING — KOLHAPUR
            </Link>
            <Link href="/website-development-kolhapur" className={LINK_CLASS}>
              WEBSITE DEVELOPMENT — KOLHAPUR
            </Link>
            <Link href="/social-media-marketing-kolhapur" className={LINK_CLASS}>
              SOCIAL MEDIA — KOLHAPUR
            </Link>
            <Link href="/digital-marketing-agency-pune" className={LINK_CLASS}>
              DIGITAL MARKETING — PUNE
            </Link>
          </div>

          <div className="flex flex-col items-start gap-3">
            <span className={EYEBROW_CLASS}>FOLLOW US</span>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className={LINK_ICON_CLASS}>
              INSTAGRAM <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={LINK_ICON_CLASS}>
              WHATSAPP <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a href={GBP_URL} target="_blank" rel="noopener noreferrer" className={LINK_ICON_CLASS}>
              REVIEW US ON GOOGLE <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://apstranslines.com/"
              target="_blank"
              rel="noopener noreferrer"
              className={LINK_ICON_CLASS}
            >
              CLIENT SHOWCASE <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="flex flex-col items-start gap-3">
            <span className={EYEBROW_CLASS}>CONTACT US</span>
            <a href="mailto:hello@digiroots.co" className={LINK_CLASS}>
              HELLO@DIGIROOTS.CO
            </a>
            <a href={`tel:${SITE_PHONE_TEL}`} className={LINK_CLASS}>
              {SITE_PHONE_DISPLAY}
            </a>
            <Link href="/contact" className={LINK_ICON_CLASS}>
              START A PROJECT <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <span className="text-[14px] font-normal uppercase tracking-[-0.5px] text-[#d5ebd3]">
              KOLHAPUR / PUNE / REMOTE
            </span>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="relative z-20 flex flex-col gap-3 border-t border-white/15 pt-6 text-[13px] font-medium uppercase tracking-[-0.4px] text-[#d5ebd3] sm:flex-row sm:items-center sm:justify-between">
          <span>{`© ${new Date().getFullYear()} DIGIROOTS. ALL RIGHTS RESERVED.`}</span>
          <span>BUILT WITH PRECISION &amp; MOTION</span>
        </div>
      </div>
    </footer>
  );
}
