import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GRAPHIC_CREATIVES } from "@/data/digiroots";
import { WHATSAPP_URL } from "@/lib/seo";

/**
 * Hero: clear local value proposition first, then the creative work itself
 * in an auto horizontal-scroll marquee (CSS transform animation, pauses on
 * hover / focus / touch, static scrollable strip under reduced motion).
 * Server component — no carousel JS ships for this section.
 */
export function HeroSection() {
  const slides = [...GRAPHIC_CREATIVES, ...GRAPHIC_CREATIVES];
  return (
    <section className="w-full pt-[120px] md:pt-[148px] pb-[40px] md:pb-[56px] flex flex-col gap-[28px] md:gap-[36px]">
      <div className="px-[20px] md:px-[30px] max-w-[1296px] w-full mx-auto flex flex-col gap-5 md:gap-6">
        <p className="inline-flex w-fit items-center gap-2 bg-[#f2f7f2] px-3.5 py-2 text-[12px] md:text-[13px] font-bold leading-none tracking-[0.04em] uppercase text-[#08330d]">
          <span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#7ae559]" />
          Digital marketing agency in Kolhapur &amp; Pune
        </p>

        <h1 className="font-display text-[54px] sm:text-[76px] md:text-[104px] xl:text-[132px] leading-[0.95] tracking-[-1px] uppercase text-black m-0 max-w-[1100px]">
          We grow local brands <span className="text-[#08330d] underline decoration-[#7ae559] decoration-[6px] md:decoration-[10px] underline-offset-[6px]">online</span>
        </h1>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <p className="text-[17px] md:text-[19px] leading-[29px] md:leading-[31px] text-[#2f332f] max-w-[640px] m-0">
            Digiroots builds websites, social media, reels, branding and ads for
            businesses in Kolhapur and Pune — the work below is live for hotels,
            jewellers, institutes and retailers near you. Creativity with
            consistency, so enquiries follow.
          </p>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/contact"
              className="group inline-flex h-[52px] items-center gap-2 bg-[#08330d] text-white px-6 text-[15px] font-semibold uppercase tracking-[-0.3px] hover:bg-[#7ae559] hover:text-[#08330d] transition-colors duration-300"
            >
              Start a project
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </Link>
            <Link
              href="/work"
              className="inline-flex h-[52px] items-center px-6 border-2 border-black text-black text-[15px] font-semibold uppercase tracking-[-0.3px] hover:bg-[#f2f7f2] transition-colors duration-300"
            >
              See our work
            </Link>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[15px] font-semibold uppercase tracking-[-0.3px] text-[#08330d] underline decoration-[#7ae559] decoration-4 underline-offset-4 hover:opacity-75"
            >
              WhatsApp us
            </a>
          </div>
        </div>
      </div>

      <div>
        <div className="marquee marquee-fade" aria-label="Recent creative work — auto-scrolling, hover or touch to pause">
          <div className="marquee-track gap-4 md:gap-5 pr-4 md:pr-5" style={{ "--marquee-duration": "46s" } as React.CSSProperties}>
            {slides.map((slide, i) => {
              const duplicate = i >= GRAPHIC_CREATIVES.length;
              return (
                <a
                  key={`${slide.id}-${i}`}
                  href={slide.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-hidden={duplicate || undefined}
                  tabIndex={duplicate ? -1 : undefined}
                  className="group relative block w-[218px] sm:w-[248px] md:w-[280px] shrink-0"
                >
                  <span className="relative block aspect-[7/9] overflow-hidden bg-[#f2f7f2]">
                    <Image
                      src={slide.image}
                      alt={duplicate ? "" : `${slide.client} — ${slide.category.toLowerCase()} creative by Digiroots`}
                      fill
                      sizes="(max-width: 640px) 218px, (max-width: 768px) 248px, 280px"
                      priority={i < 2}
                      loading={i < 2 ? undefined : "lazy"}
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </span>
                  <span className="mt-3 flex items-baseline justify-between gap-2">
                    <span className="text-[13px] font-bold uppercase tracking-[-0.3px] text-black group-hover:text-[#08330d]">{slide.client}</span>
                    <span className="text-[11px] font-semibold uppercase tracking-[-0.3px] text-[#2f332f] text-right">{slide.category}</span>
                  </span>
                </a>
              );
            })}
          </div>
        </div>
        <p className="px-[20px] md:px-[30px] max-w-[1296px] w-full mx-auto mt-5 text-[13px] font-semibold uppercase tracking-[-0.3px] text-[#2f332f]">
          Recent creatives — tap any card to see it live on Instagram
        </p>
      </div>
    </section>
  );
}
