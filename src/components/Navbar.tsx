"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "motion/react";
import { Menu, X, ArrowUpRight, ChevronDown } from "lucide-react";
import Link from "next/link";
import { DigirootsLogo } from "./DigirootsLogo";

const NAV_LINKS = [
  { label: "CREATIVES", href: "/#creatives" },
  { label: "ABOUT US", href: "/#about" },
  { label: "SERVICES", href: "/#services" },
  { label: "WORK", href: "/#web-projects" },
  { label: "CLIENTS", href: "/#clients" },
];

const DRAWER_ROUTES = [
  { num: "01", label: "HOME", href: "/", active: true },
  { num: "02", label: "CREATIVES", href: "/#creatives", active: false },
  { num: "03", label: "CLIENTS", href: "/#clients", active: false },
  { num: "04", label: "ABOUT US", href: "/#about", active: false },
  { num: "05", label: "SERVICES", href: "/#services", active: false },
  { num: "06", label: "WORK", href: "/#web-projects", active: false },
  { num: "07", label: "CONTACT", href: "/#hire-us", active: false },
  { num: "08", label: "BLOG", href: "/blog", active: false },
];

const EASE = [0.44, 0, 0.56, 1] as const;

export function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawerOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,box-shadow,border-color,backdrop-filter] duration-500 ${
        scrolled
          ? "bg-white/95 backdrop-blur-xl border-b border-black/[0.06] shadow-[0_12px_32px_-16px_rgba(8,51,13,0.18)]"
          : "bg-white/95 backdrop-blur-xl border-b border-transparent"
      }`}
    >
      <div className="page-shell w-full">
      <div
        className={`page-container flex items-center justify-between gap-[20px] transition-[height] duration-500 ${
          scrolled ? "h-[72px]" : "h-[96px]"
        }`}
      >
        {/* Left: Brand Wordmark */}
        <Link
          href="/"
          aria-label="Digiroots — home"
          className="inline-flex items-center shrink-0 transition-opacity duration-300 hover:opacity-70"
        >
          <DigirootsLogo variant="dark" size="nav" />
        </Link>

        {/* Desktop Links (>= 1024px) */}
        <nav className="hidden lg:flex items-center gap-[20px] xl:gap-[32px]">
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="nav-underline melyn-link text-[14px] xl:text-[16px] font-medium leading-[27.2px] tracking-[-0.5px] uppercase text-black hover:text-[#08330d] whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}

          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            className="nav-underline melyn-link inline-flex items-center gap-1 text-[14px] xl:text-[16px] font-medium leading-[27.2px] tracking-[-0.5px] uppercase text-black hover:text-[#08330d] whitespace-nowrap cursor-pointer"
            aria-expanded={drawerOpen}
          >
            INDEX{" "}
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-300 ${
                drawerOpen ? "rotate-180" : ""
              }`}
            />
          </button>
        </nav>

        {/* Right: Primary CTA + Mobile/Tablet Hamburger */}
        <div className="flex items-center gap-3 shrink-0">
          <motion.a
            href="/#hire-us"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 400, damping: 22 }}
            className="group h-[44px] bg-[#08330d] text-white px-[16px] xl:w-[129px] xl:px-[22px] inline-flex items-center justify-center gap-[6px] text-[14px] xl:text-[16px] font-medium tracking-[-0.5px] uppercase whitespace-nowrap hover:bg-[#7ae559] hover:text-black transition-colors duration-300"
          >
            HIRE US
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </motion.a>

          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-label={drawerOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={drawerOpen}
            className="lg:hidden w-[48px] h-[48px] bg-[#f2f7f2] text-black flex items-center justify-center hover:bg-[#e5efe5] transition-colors cursor-pointer"
          >
            <AnimatePresence mode="wait" initial={false}>
              {drawerOpen ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.25, ease: EASE }}
                  className="inline-flex"
                >
                  <X className="w-5 h-5" />
                </motion.span>
              ) : (
                <motion.span
                  key="open"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.25, ease: EASE }}
                  className="inline-flex"
                >
                  <Menu className="w-5 h-5" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>
      </div>

      {/* Tablet / Mobile / Index Menu Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="page-shell overflow-hidden w-full bg-white shadow-sm"
          >
            <div className="page-container grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-4 py-8">
              {DRAWER_ROUTES.map((route, i) => (
                <motion.a
                  key={route.num}
                  href={route.href}
                  onClick={() => setDrawerOpen(false)}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{
                    delay: 0.06 + i * 0.045,
                    duration: 0.4,
                    ease: EASE,
                  }}
                  className="group flex items-baseline gap-3 py-1"
                >
                  <span className="text-[14px] font-medium text-[#2f332f] tracking-[-0.5px]">
                    {route.num}
                  </span>
                  <span
                    className={`font-display text-[32px] md:text-[42px] xl:text-[48px] leading-[1.1] tracking-[-0.5px] uppercase transition-colors duration-300 ${
                      route.active
                        ? "text-[#08330d]"
                        : "text-black group-hover:text-[#08330d]"
                    }`}
                  >
                    {route.label}
                  </span>
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll Progress Bar */}
      <motion.div
        style={{ scaleX: progress }}
        className={`absolute bottom-0 left-0 right-0 h-[2px] bg-[#7ae559] origin-left transition-opacity duration-500 ${
          scrolled ? "opacity-100" : "opacity-0"
        }`}
      />
    </header>
  );
}