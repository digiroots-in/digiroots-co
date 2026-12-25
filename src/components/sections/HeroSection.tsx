import { HeroMarquee } from "@/components/framer/HeroMarquee";
import { GRAPHIC_CREATIVES } from "@/data/digiroots";

/**
 * Original hero elements, improved: SEO-friendly bracket eyebrow,
 * huge DIGIROOTS type centred, then the auto horizontal-scroll
 * creative carousel (CSS marquee, see HeroMarquee).
 *
 * LCP rule: eyebrow/title/carousel are visible at first paint.
 * Entrance is a CSS animation (.hero-rise in globals.css) that is
 * translate-only (never opacity 0), 0.35s, with no delay over
 * 0.1s — server-rendered HTML never ships the hero invisible and
 * there is no blank/delayed hero while JS hydrates.
 *
 * DIGIROOTS scales with the viewport via clamp(): ~230px at
 * 1920px wide, ~138px at 1024px, and still one line on mobile.
 * Spacing is tight so nav -> eyebrow -> title -> carousel ->
 * "[ MARKETING ISN'T MAGIC ]" reads as one composed hero.
 */
export function HeroSection() {
  // Reduced motion is handled in CSS (globals.css collapses animation
  // duration), so server and client render identical markup.
  const rise = (delay: string) => ({ style: { animationDelay: delay } });
  const riseClass = "hero-rise ";

  return (
    <section
      id="creatives"
      className="w-full pt-[104px] md:pt-[112px] pb-[16px] md:pb-[20px] flex flex-col gap-[10px] md:gap-[12px]"
    >
      <div className="page-shell">
        <div className="page-container flex flex-col items-center text-center gap-1 md:gap-1.5">
          <p {...rise("0s")} className={`${riseClass}eyebrow`}>
            [ DIGITAL MARKETING AGENCY IN KOLHAPUR &amp; PUNE ]
          </p>

          <h1
            {...rise("0.05s")}
            className={`${riseClass}font-display text-[clamp(72px,18.5vw,330px)] leading-[0.85] tracking-[-0.01em] uppercase whitespace-nowrap text-black m-0`}
          >
            DIGIROOTS
          </h1>
        </div>
      </div>

      <div {...rise("0.1s")} className={riseClass.trim() || undefined}>
        <HeroMarquee slides={GRAPHIC_CREATIVES} />
      </div>

      <div className="page-shell">
        <div
          {...rise("0.1s")}
          className={`${riseClass}page-container text-center`}
        >
          <p className="eyebrow">[ MARKETING ISN’T MAGIC ]</p>
        </div>
      </div>
    </section>
  );
}
