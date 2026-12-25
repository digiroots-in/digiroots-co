"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, ChevronDown } from "lucide-react";
import { DigirootsLogo } from "./DigirootsLogo";
import { WHATSAPP_URL } from "@/lib/seo";

const SERVICE_LINKS = [
  { label: "Digital marketing in Kolhapur", href: "/digital-marketing-agency-kolhapur", note: "Social, ads, SEO & strategy" },
  { label: "Website development in Kolhapur", href: "/website-development-kolhapur", note: "Fast sites that bring enquiries" },
  { label: "Social media in Kolhapur", href: "/social-media-marketing-kolhapur", note: "Posts, reels & brand systems" },
  { label: "Digital marketing in Pune", href: "/digital-marketing-agency-pune", note: "For Pune & growing brands" },
  { label: "All services", href: "/service", note: "Everything we do, in one place" },
];

const NAV_LINKS = [
  { label: "Work", href: "/work" },
  { label: "Pricing", href: "/pricing" },
  { label: "Guides", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname() ?? "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const servicesActive = SERVICE_LINKS.some((l) => isActive(pathname, l.href));

  // Close menus whenever the route changes.
  useEffect(() => {
    setMenuOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const y = window.scrollY;
        setScrolled(y > 24);
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (progressRef.current) {
          progressRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
        }
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen && !servicesOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setServicesOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen, servicesOpen]);

  const linkClass = (active: boolean) =>
    `nav-underline melyn-link relative text-[15px] font-semibold tracking-[-0.3px] uppercase py-2 ${
      active ? "text-[#08330d] after:!scale-x-100" : "text-black hover:text-[#08330d]"
    }`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,box-shadow,border-color] duration-300 ${
        scrolled || menuOpen
          ? "bg-white/90 backdrop-blur-xl border-b border-black/[0.06] shadow-[0_12px_32px_-16px_rgba(8,51,13,0.18)]"
          : "bg-white border-b border-transparent"
      }`}
    >
      <div
        className={`w-full max-w-[1440px] mx-auto px-[20px] lg:px-[30px] flex items-center justify-between gap-[20px] transition-[height] duration-300 ${
          scrolled ? "h-[68px]" : "h-[88px] md:h-[96px]"
        }`}
      >
        <Link href="/" aria-label="Digiroots — home" className="inline-flex items-center shrink-0 transition-opacity duration-300 hover:opacity-70">
          <DigirootsLogo variant="dark" size="nav" />
        </Link>

        <nav aria-label="Primary" className="hidden xl:flex items-center gap-[30px]">
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              onClick={() => setServicesOpen((v) => !v)}
              onFocus={() => setServicesOpen(true)}
              className={`${linkClass(servicesActive)} inline-flex items-center gap-1 cursor-pointer uppercase`}
            >
              Services
              <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${servicesOpen ? "rotate-180" : ""}`} aria-hidden="true" />
            </button>
            <div
              className={`absolute left-1/2 -translate-x-1/2 top-full pt-3 transition-all duration-200 ${
                servicesOpen ? "opacity-100 visible translate-y-0" : "opacity-0 invisible translate-y-1 pointer-events-none"
              }`}
            >
              <div className="w-[360px] bg-white border border-black/10 shadow-[0_24px_48px_-20px_rgba(8,51,13,0.35)] p-2">
                {SERVICE_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive(pathname, item.href) ? "page" : undefined}
                    className="group flex items-start justify-between gap-3 px-4 py-3 hover:bg-[#f2f7f2] focus-visible:bg-[#f2f7f2]"
                  >
                    <span>
                      <span className="block text-[15px] font-semibold tracking-[-0.3px] text-black group-hover:text-[#08330d]">{item.label}</span>
                      <span className="block text-[13px] text-[#2f332f] mt-0.5">{item.note}</span>
                    </span>
                    <ArrowUpRight className="w-4 h-4 mt-1 shrink-0 text-[#08330d] opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(pathname, item.href) ? "page" : undefined}
              className={linkClass(isActive(pathname, item.href))}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex h-[44px] items-center px-4 border-2 border-[#08330d] text-[#08330d] text-[14px] font-semibold uppercase tracking-[-0.3px] hover:bg-[#7ae559] hover:border-[#7ae559] hover:text-[#08330d] transition-colors duration-300"
          >
            WhatsApp
          </a>
          <Link
            href="/contact"
            className="group h-[44px] bg-[#08330d] text-white px-[18px] inline-flex items-center justify-center gap-[6px] text-[14px] md:text-[15px] font-semibold tracking-[-0.3px] uppercase hover:bg-[#7ae559] hover:text-[#08330d] transition-colors duration-300"
          >
            Start a project
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            className="xl:hidden w-[48px] h-[48px] bg-[#f2f7f2] text-black flex items-center justify-center hover:bg-[#e5efe5] transition-colors cursor-pointer"
          >
            {menuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={`xl:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-out ${
          menuOpen ? "max-h-[calc(100dvh-68px)] opacity-100 overflow-y-auto" : "max-h-0 opacity-0"
        }`}
      >
        <nav aria-label="Mobile" className="px-[20px] lg:px-[30px] pb-8 pt-2 bg-white">
          <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#2f332f] pt-4 pb-2">Services</p>
          <ul className="flex flex-col">
            {SERVICE_LINKS.map((item) => (
              <li key={item.href} className="border-b border-black/[0.07]">
                <Link
                  href={item.href}
                  aria-current={isActive(pathname, item.href) ? "page" : undefined}
                  className={`flex items-center justify-between py-3.5 text-[17px] font-semibold tracking-[-0.3px] ${
                    isActive(pathname, item.href) ? "text-[#08330d]" : "text-black"
                  }`}
                >
                  {item.label}
                  <ArrowUpRight className="w-4 h-4 text-[#08330d]" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
          <ul className="flex flex-col mt-4">
            {NAV_LINKS.map((item) => (
              <li key={item.href} className="border-b border-black/[0.07]">
                <Link
                  href={item.href}
                  aria-current={isActive(pathname, item.href) ? "page" : undefined}
                  className={`flex items-center justify-between py-3.5 font-display text-[30px] leading-none uppercase tracking-[-0.5px] ${
                    isActive(pathname, item.href) ? "text-[#08330d]" : "text-black"
                  }`}
                >
                  {item.label}
                  <ArrowUpRight className="w-5 h-5 text-[#08330d]" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 flex h-[52px] items-center justify-center bg-[#7ae559] text-[#08330d] text-[15px] font-bold uppercase tracking-[-0.3px]"
          >
            Chat on WhatsApp
          </a>
        </nav>
      </div>

      <div
        ref={progressRef}
        aria-hidden="true"
        className={`absolute bottom-0 left-0 right-0 h-[2px] bg-[#7ae559] origin-left scale-x-0 transition-opacity duration-300 ${
          scrolled ? "opacity-100" : "opacity-0"
        }`}
      />
    </header>
  );
}
