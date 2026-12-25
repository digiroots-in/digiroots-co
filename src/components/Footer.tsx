import React from "react";
import Link from "next/link";
import { SITE_PHONE_DISPLAY, SITE_PHONE_TEL, WHATSAPP_URL, INSTAGRAM_URL, GBP_URL } from "@/lib/seo";
import { ArrowUpRight } from "lucide-react";
import { DigirootsLogo } from "./DigirootsLogo";
import { LazyFooterGame } from "./LazyBelowFold";

export function Footer() {
  return (
    <footer
      id="contact"
      data-cursor-theme="dark"
      className="relative overflow-hidden w-full bg-[#08330d] text-white px-[20px] md:px-[30px] pt-[56px] md:pt-[72px] pb-[48px]"
    >
      <div className="max-w-[1296px] mx-auto flex flex-col justify-between gap-14">
        {/* Fruit Ninja HUD + Full-Bleed Footer Canvas */}
        <LazyFooterGame />

        {/* Top Row: Oversized Logo + CTA Block */}
        <div className="relative z-20 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <div>
            <DigirootsLogo variant="light" size="footer" />
          </div>

          <div className="flex flex-col items-start lg:items-end gap-5">
            <h3 className="font-display text-[36px] md:text-[40px] lg:text-[48px] leading-[1.15] tracking-[-0.5px] uppercase text-white lg:text-right max-w-[460px]">
              Let’s grow your brand online
            </h3>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Link
                href="/contact"
                className="h-[48px] bg-[#7ae559] text-[#08330d] px-[22px] inline-flex items-center justify-center gap-[6px] text-[15px] font-bold tracking-[-0.3px] uppercase hover:bg-white transition-colors duration-300"
              >
                Start a project <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="h-[48px] border-2 border-white/60 text-white px-[22px] inline-flex items-center justify-center text-[15px] font-semibold tracking-[-0.3px] uppercase hover:border-[#7ae559] hover:text-[#7ae559] transition-colors duration-300"
              >
                WhatsApp us
              </a>
            </div>
          </div>
        </div>

        {/* Middle Row: 3 Navigation Columns */}
        <div className="relative z-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pt-4">
          <div className="flex flex-col gap-3">
            <span className="text-[16px] font-normal tracking-[-0.5px] uppercase text-[#d5ebd3]">
              COMPANY
            </span>
            <Link
              href="/work"
              className="melyn-link text-[16px] font-medium tracking-[-0.5px] uppercase text-white hover:text-[#7ae559]"
            >
              OUR WORK
            </Link>
            <Link
              href="/about"
              className="melyn-link text-[16px] font-medium tracking-[-0.5px] uppercase text-white hover:text-[#7ae559]"
            >
              ABOUT US
            </Link>
            <Link
              href="/service"
              className="melyn-link text-[16px] font-medium tracking-[-0.5px] uppercase text-white hover:text-[#7ae559]"
            >
              SERVICES
            </Link>
            <Link
              href="/work"
              className="melyn-link text-[16px] font-medium tracking-[-0.5px] uppercase text-white hover:text-[#7ae559]"
            >
              SELECTED WORK
            </Link>
          </div>

          <div className="flex flex-col gap-3">
            <span className="text-[16px] font-normal tracking-[-0.5px] uppercase text-[#d5ebd3]">
              FOLLOW US
            </span>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="melyn-link inline-flex items-center gap-1 text-[16px] font-medium tracking-[-0.5px] uppercase text-white hover:text-[#7ae559]">
              INSTAGRAM <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a href={`tel:${SITE_PHONE_TEL}`} className="melyn-link text-[16px] font-medium tracking-[-0.5px] uppercase text-white hover:text-[#7ae559]">{SITE_PHONE_DISPLAY}</a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="melyn-link inline-flex items-center gap-1 text-[16px] font-medium tracking-[-0.5px] uppercase text-white hover:text-[#7ae559]">
              WHATSAPP <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a href={GBP_URL} target="_blank" rel="noopener noreferrer" className="melyn-link inline-flex items-center gap-1 text-[16px] font-medium tracking-[-0.5px] uppercase text-white hover:text-[#7ae559]">
              REVIEW US ON GOOGLE <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <Link href="/contact" className="melyn-link inline-flex items-center gap-1 text-[16px] font-medium tracking-[-0.5px] uppercase text-white hover:text-[#7ae559]">
              START A PROJECT <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            <Link href="/digital-marketing-agency-kolhapur" className="melyn-link text-[16px] font-medium tracking-[-0.5px] uppercase text-white hover:text-[#7ae559]">DIGITAL MARKETING — KOLHAPUR</Link>
            <Link href="/website-development-kolhapur" className="melyn-link text-[16px] font-medium tracking-[-0.5px] uppercase text-white hover:text-[#7ae559]">WEBSITE DEVELOPMENT — KOLHAPUR</Link>
            <Link href="/social-media-marketing-kolhapur" className="melyn-link text-[16px] font-medium tracking-[-0.5px] uppercase text-white hover:text-[#7ae559]">SOCIAL MEDIA — KOLHAPUR</Link>
            <Link href="/digital-marketing-agency-pune" className="melyn-link text-[16px] font-medium tracking-[-0.5px] uppercase text-white hover:text-[#7ae559]">DIGITAL MARKETING — PUNE</Link>
            <a
              href="https://apstranslines.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="melyn-link inline-flex items-center gap-1 text-[16px] font-medium tracking-[-0.5px] uppercase text-white hover:text-[#7ae559]"
            >
              CLIENT SHOWCASE <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="flex flex-col gap-3">
            <span className="text-[16px] font-normal tracking-[-0.5px] uppercase text-[#d5ebd3]">
              GUIDES
            </span>
            <Link href="/blog" className="melyn-link text-[16px] font-medium tracking-[-0.5px] uppercase text-white hover:text-[#7ae559]">ALL GUIDES</Link>
            <Link href="/blog/digital-marketing-cost-kolhapur" className="melyn-link text-[16px] font-medium tracking-[-0.5px] uppercase text-white hover:text-[#7ae559]">MARKETING COST IN KOLHAPUR</Link>
            <Link href="/blog/website-cost-kolhapur" className="melyn-link text-[16px] font-medium tracking-[-0.5px] uppercase text-white hover:text-[#7ae559]">WEBSITE COST IN KOLHAPUR</Link>
            <Link href="/pricing" className="melyn-link text-[16px] font-medium tracking-[-0.5px] uppercase text-white hover:text-[#7ae559]">PRICING</Link>
          </div>

          <div className="flex flex-col gap-3">
            <span className="text-[16px] font-normal tracking-[-0.5px] uppercase text-[#d5ebd3]">
              CONTACT US
            </span>
            <a
              href="mailto:hello@digiroots.co"
              className="melyn-link text-[16px] font-medium tracking-[-0.5px] uppercase text-white hover:text-[#7ae559]"
            >
              HELLO@DIGIROOTS.CO
            </a>
            <span className="text-[14px] font-normal tracking-[-0.5px] uppercase text-[#d5ebd3]">
              KOLHAPUR / PUNE / REMOTE
            </span>
            <span className="text-[14px] font-normal tracking-[-0.5px] uppercase text-[#d5ebd3]">
              MON–SAT · 10 AM – 6 PM
            </span>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="relative z-20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-4 text-[13px] font-medium uppercase tracking-[-0.4px] text-[#d5ebd3]">
          <span>© {new Date().getFullYear()} DIGIROOTS. ALL RIGHTS RESERVED.</span>
          <a href="#top" className="melyn-link text-white hover:text-[#7ae559]">BACK TO TOP ↑</a>
        </div>
      </div>
    </footer>
  );
}
