"use client";

import { motion, useReducedMotion } from "motion/react";
import { TESTIMONIALS } from "@/data/digiroots";
import { Reveal } from "@/components/framer/Reveal";

export function TestimonialsSection() {
  const reduce = useReducedMotion();
  return (
    <section className="w-full bg-white px-[20px] md:px-[30px] pt-[80px] md:pt-[120px] pb-[48.5px]">
      <div className="max-w-[1296px] mx-auto flex flex-col gap-10">
        <Reveal>
          <p className="text-[14px] font-semibold leading-[23.8px] tracking-[-0.5px] uppercase text-[#08330d] m-0">
            ❤️ “BY 50K+ CREATORS &amp; BRANDS”
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
            key={t.author}
            initial={reduce ? false : { opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
            whileHover={reduce ? undefined : { y: -4 }}
            className="flex flex-col gap-4 pt-2 border-t-2 border-transparent hover:border-[#7ae559] transition-colors duration-300"
          >
              <p className="text-[20px] font-medium leading-[34px] tracking-[-0.5px] uppercase text-black">
                “{t.quote}”
              </p>
              <div className="flex items-center gap-3 text-[14px] leading-[23.8px] tracking-[-0.5px] uppercase">
                <span className="font-semibold text-[#08330d]">{t.author}</span>
                <span className="text-[#2f332f]">/ {t.role}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
