"use client";

import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Reveal } from "@/components/framer/Reveal";
import { Logo3DCarousel } from "@/components/framer/Logo3DCarousel";
import { CLIENT_WORKS } from "@/data/digiroots";

export function ClientSection() {
  const reduce = useReducedMotion();
  const instagramClients = CLIENT_WORKS.filter((c) =>
    c.instagramUrl.includes("instagram.com")
  );

  return (
    <section id="clients" className="w-full bg-white py-10 md:py-12">
      <div className="page-shell">
        <Reveal className="page-container mb-5">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
            <span className="text-[13px] md:text-[14px] font-semibold leading-[22px] tracking-[-0.5px] uppercase text-[#2f332f]">
              [ TRUSTED BY GROWING BRANDS &amp; ENTERPRISES ]
            </span>
            <span className="shrink-0 text-[13px] md:text-[14px] font-semibold leading-[22px] tracking-[-0.5px] uppercase text-[#08330d]">
              11+ ACTIVE PARTNERS
            </span>
          </div>
        </Reveal>
      </div>

      <Logo3DCarousel items={CLIENT_WORKS} speed={44} maxBlur={1.2} height={112} />

      <div className="page-shell">
        <div className="page-container mt-5 flex flex-wrap gap-2">
          {instagramClients.map((client) => (
            <motion.a
              initial={false}
              whileHover={reduce ? undefined : { y: -2 }}
              whileTap={reduce ? undefined : { scale: 0.97 }}
              key={client.name}
              href={client.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex max-w-full items-center gap-1.5 whitespace-nowrap px-3 py-1.5 bg-[#f2f7f2] hover:bg-[#7ae559] text-black text-[12px] font-semibold uppercase tracking-[-0.3px] transition-colors duration-300"
            >
              <span className="truncate">{client.name}</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
