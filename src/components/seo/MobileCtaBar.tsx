import Link from "next/link";
import { SITE_PHONE_TEL, WHATSAPP_URL } from "@/lib/seo";

// Mobile sticky conversion bar (hidden on md+): call / WhatsApp / start.
export function MobileCtaBar() {
  return (
    <nav aria-label="Quick contact" className="fixed bottom-0 inset-x-0 z-40 md:hidden grid grid-cols-3 bg-ink text-paper">
      <a href={`tel:${SITE_PHONE_TEL}`} className="py-4 text-center font-bold uppercase text-[14px]">Call now</a>
      <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="py-4 text-center font-bold uppercase text-[14px] bg-pine-800">WhatsApp</a>
      <Link href="/contact" className="py-4 text-center font-bold uppercase text-[14px] bg-lime-500 text-ink">Start a project</Link>
    </nav>
  );
}
