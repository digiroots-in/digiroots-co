import { HeroSplay } from "@/components/framer/HeroSplay";
import { GRAPHIC_CREATIVES } from "@/data/digiroots";

/**
 * Original hero, polished inside its own design: bracket eyebrow,
 * huge DIGIROOTS type centred at ~70% of the container width
 * (display-hero clamp in globals.css), green pill labels, then
 * the exact Framer Splay creative carousel (HeroSplay).
 * No BRAND STRATEGY box (Roots, 2026-12-25).
 *
 * LCP rule: eyebrow/title/carousel visible at first paint.
 * Entrance is translate-only CSS (.hero-rise), never opacity 0.
 */
export function HeroSection() {
  const rise = (delay: string) => ({ style: { animationDelay: delay } });
  return (
    <section id="creatives" className="w-full bg-paper pt-[108px] md:pt-[120px] pb-6 md:pb-8 flex flex-col gap-4 md:gap-5">
      <div className="page-shell">
        <div className="page-container flex flex-col items-center text-center gap-3">
          <p {...rise("0s")} className="hero-rise eyebrow">
            [ DIGITAL MARKETING AGENCY IN KOLHAPUR &amp; PUNE ]
          </p>
          <h1 {...rise("0.05s")} className="hero-rise display-hero whitespace-nowrap text-ink m-0">
            DIGIROOTS
          </h1>
          <div {...rise("0.08s")} className="hero-rise flex flex-wrap items-center justify-center gap-2">
            <span className="pill">Websites</span>
            <span className="pill pill-sage">Social Media</span>
            <span className="pill pill-soft">Branding</span>
            <span className="pill">Meta Ads</span>
          </div>
        </div>
      </div>

      <div {...rise("0.1s")} className="hero-rise">
        <HeroSplay slides={GRAPHIC_CREATIVES} />
      </div>

      <div className="page-shell">
        <div {...rise("0.1s")} className="hero-rise page-container text-center">
          <p className="eyebrow">[ MARKETING ISN’T MAGIC ]</p>
        </div>
      </div>
    </section>
  );
}
