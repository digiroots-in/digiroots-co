import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { CLIENT_WORKS } from "@/data/digiroots";

/** Client logos in a CSS auto-scroll marquee (replaces the rAF 3D carousel). */
export function ClientSection() {
  const instagramClients = CLIENT_WORKS.filter((c) => c.instagramUrl.includes("instagram.com"));
  const logos = [...CLIENT_WORKS, ...CLIENT_WORKS];

  return (
    <section id="clients" aria-label="Brands we work with" className="w-full bg-[#f8fbf8] border-y border-black/[0.06] py-[44px] md:py-[56px]">
      <div className="px-[20px] md:px-[30px] max-w-[1296px] mx-auto mb-7 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <h2 className="text-[14px] font-bold tracking-[0.04em] uppercase text-[#08330d] m-0">
          Brands we work with
        </h2>
        <span className="text-[13px] font-semibold tracking-[-0.3px] uppercase text-[#2f332f]">
          Hospitality · Jewellery · Education · Retail · Logistics
        </span>
      </div>

      <div className="marquee marquee-fade" aria-label="Client logos — auto-scrolling, hover or touch to pause">
        <div className="marquee-track items-center gap-12 md:gap-16 pr-12 md:pr-16" style={{ "--marquee-duration": "38s" } as React.CSSProperties}>
          {logos.map((client, i) => {
            const duplicate = i >= CLIENT_WORKS.length;
            return (
              <a
                key={`${client.name}-${i}`}
                href={client.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-hidden={duplicate || undefined}
                tabIndex={duplicate ? -1 : undefined}
                aria-label={duplicate ? undefined : client.name}
                className="flex shrink-0 flex-col items-center justify-center gap-1.5 px-2 opacity-80 hover:opacity-100 transition-opacity"
              >
                {client.logoSrc ? (
                  <>
                    <Image
                      src={client.logoSrc}
                      alt={duplicate ? "" : client.name}
                      width={56}
                      height={56}
                      loading="lazy"
                      className={client.isAvatar ? "h-[52px] w-[52px] rounded-full object-cover" : "h-[48px] w-auto max-w-[150px] object-contain"}
                    />
                    <span className="text-[11px] font-semibold uppercase tracking-[-0.3px] text-[#08330d]">{client.shortName}</span>
                  </>
                ) : (
                  <>
                    <span className="font-display text-[28px] leading-none uppercase text-[#08330d] inline-flex items-baseline gap-1">
                      {client.shortName}
                      <span aria-hidden="true" className="inline-block w-1.5 h-1.5 rounded-full bg-[#7ae559]" />
                    </span>
                    <span className="text-[10px] font-semibold uppercase tracking-[-0.3px] text-[#2f332f]">{client.category}</span>
                  </>
                )}
              </a>
            );
          })}
        </div>
      </div>

      <div className="px-[20px] md:px-[30px] max-w-[1296px] mx-auto mt-7 flex flex-wrap gap-2">
        {instagramClients.map((client) => (
          <a
            key={client.name}
            href={client.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-black/[0.08] hover:bg-[#7ae559] hover:border-[#7ae559] text-black text-[12px] font-semibold uppercase tracking-[-0.3px] transition-colors duration-300"
          >
            <span>{client.name}</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </a>
        ))}
      </div>
    </section>
  );
}
