"use client";

import { TESTIMONIALS } from "@/data/digiroots";

export function TestimonialsSection() {
  return (
    <section className="w-full bg-white px-[20px] md:px-[30px] pt-[80px] md:pt-[120px] pb-[48.5px]">
      <div className="max-w-[1296px] mx-auto flex flex-col gap-10">
        <p className="text-[14px] font-semibold leading-[23.8px] tracking-[-0.5px] uppercase text-[#08330d]">
          ❤️ “BY 50K+ CREATORS &amp; BRANDS”
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
          {TESTIMONIALS.map((t) => (
            <div key={t.author} className="flex flex-col gap-4 pt-2">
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
  );
}
