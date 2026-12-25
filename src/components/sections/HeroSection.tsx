import { HeroMarquee } from "@/components/framer/HeroMarquee";
import { GRAPHIC_CREATIVES } from "@/data/digiroots";

/**
 * Original hero elements, improved: SEO-friendly bracket eyebrow,
 * huge DIGIROOTS type centred at a reduced size, then the auto horizontal-scroll
 * creative carousel (CSS marquee, see HeroMarquee).
 *
 * Entrance is a CSS animation (.hero-rise in globals.css), NOT a JS
 * initial-hidden state: server-rendered HTML must never ship the hero
 * invisible. If hydration/animation JS is delayed or fails, the CSS
 * animation still runs and ends at opacity 1 — content visible by
 * default, motion only enhances.
 */
export function HeroSection() {
  // Reduced motion is handled in CSS (globals.css collapses animation
  // duration), so server and client render identical markup.
  const rise = (delay: string) => ({ style: { animationDelay: delay } });
  const riseClass = "hero-rise ";

  return (
    <section
      id="creatives"
      className="w-full pt-[120px] md:pt-[148px] xl:pt-[140px] pb-[32px] md:pb-[42px] flex flex-col gap-[20px] md:gap-[28px]"
    >
      <div className="page-shell">
        <div className="page-container flex flex-col items-center text-center gap-3 md:gap-4">
          <p
            {...rise("0.05s")}
            className={`${riseClass}text-[13px] md:text-[14px] font-semibold leading-[22px] md:leading-[23.8px] tracking-[-0.5px] uppercase text-[#08330d] m-0`}
          >
            [ DIGITAL MARKETING AGENCY IN KOLHAPUR &amp; PUNE ]
          </p>

          <h1
            {...rise("0.15s")}
            className={`${riseClass}font-display text-[54px] sm:text-[72px] md:text-[96px] xl:text-[168px] leading-[0.95] tracking-[-1.5px] md:tracking-[-2px] uppercase text-black m-0`}
          >
            DIGIROOTS
          </h1>
        </div>
      </div>

      <div {...rise("0.45s")} className={riseClass.trim() || undefined}>
        <HeroMarquee slides={GRAPHIC_CREATIVES} />
      </div>

      <div className="page-shell">
        <div
          {...rise("0.6s")}
          className={`${riseClass}page-container text-center`}
        >
          <p className="text-[13px] md:text-[14px] font-semibold leading-[22px] md:leading-[23.8px] tracking-[-0.5px] uppercase text-[#08330d] m-0">
            [ MARKETING ISN’T MAGIC ]
          </p>
        </div>
      </div>
    </section>
  );
}
