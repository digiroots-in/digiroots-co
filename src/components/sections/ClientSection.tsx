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
    <section id="clients" className="w-full bg-white py-[48px]">
      <Reveal className="px-[20px] md:px-[30px] max-w-[1296px] mx-auto mb-6"><div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <span className="text-[14px] font-semibold tracking-[-0.5px] uppercase text-[#2f332f]">
          [ TRUSTED BY GROWING BRANDS &amp; ENTERPRISES ]
        </span>
        <span className="text-[14px] font-semibold tracking-[-0.5px] uppercase text-[#08330d]">
          11+ ACTIVE PARTNERS
        </span>
      </div></Reveal>

      <Logo3DCarousel items={CLIENT_WORKS} speed={44} maxBlur={3.5} height={124} />

      <div className="px-[20px] md:px-[30px] max-w-[1296px] mx-auto mt-6 flex flex-wrap gap-2">
        {instagramClients.map((client, i) => (
          <motion.a
            initial={reduce ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
            whileHover={reduce ? undefined : { y: -2 }}
            whileTap={reduce ? undefined : { scale: 0.97 }}
            key={client.name}
            href={client.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#f2f7f2] hover:bg-[#7ae559] text-black text-[12px] font-semibold uppercase tracking-[-0.3px] transition-colors duration-300"
          >
            <span>{client.name}</span>
            <ArrowUpRight
              className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </motion.a>
        ))}
      </div>
    </section>
  );
}
