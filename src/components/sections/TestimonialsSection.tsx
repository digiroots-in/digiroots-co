import Link from "next/link";
import { TESTIMONIALS } from "@/data/digiroots";

export function TestimonialsSection() {
  return (
    <section aria-label="What clients say" className="w-full bg-white px-[20px] md:px-[30px] py-[64px] md:py-[96px]">
      <div className="max-w-[1296px] mx-auto flex flex-col gap-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-3">
            <p className="text-[13px] md:text-[14px] font-bold tracking-[0.04em] uppercase text-[#08330d] m-0">
              What clients say
            </p>
            <h2 className="font-display text-[44px] md:text-[64px] xl:text-[84px] leading-[0.98] tracking-[-1px] uppercase text-black m-0">
              Trusted on the ground
            </h2>
          </div>
          <Link href="/testimonial" className="text-[15px] font-semibold uppercase tracking-[-0.3px] text-[#08330d] underline decoration-[#7ae559] decoration-4 underline-offset-4">
            More testimonials
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {TESTIMONIALS.map((t) => (
            <figure key={t.author} className="m-0 bg-[#f8fbf8] border border-black/[0.06] border-l-4 border-l-[#7ae559] p-7 md:p-9 flex flex-col gap-5">
              <blockquote className="m-0 text-[19px] md:text-[21px] font-medium leading-[32px] tracking-[-0.4px] text-black">
                “{t.quote.charAt(0) + t.quote.slice(1).toLowerCase()}”
              </blockquote>
              <figcaption className="flex items-center gap-3 text-[14px] leading-[22px] uppercase">
                <span className="font-bold text-[#08330d]">{t.author}</span>
                <span className="text-[#2f332f]">/ {t.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
