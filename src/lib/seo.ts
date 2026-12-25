import type { Metadata } from "next";

export const SITE_URL = "https://digiroots.co";
export const SITE_NAME = "Digiroots";
export const SITE_EMAIL = "hello@digiroots.co";
// Confirmed by Ayush 24 Dec 2026. Street address still TODO (service-area ok).
export const SITE_PHONE_DISPLAY = "+91 70284 69067";
export const SITE_PHONE_TEL = "+917028469067";
export const WHATSAPP_URL = "https://wa.me/917028469067";
export const INSTAGRAM_URL = "https://www.instagram.com/digiroots.co/";
export const GBP_URL = "https://share.google/DhVs9N3ayMMfvgvhK";
// Generated 1200x630 PNG via src/app/opengraph-image.tsx (next/og).
export const OG_IMAGE = "/opengraph-image";

export function pageMetadata(opts: {
  title: string;
  description: string;
  path: string;
  /** Optional 1200x630 social/cover image path (defaults to site OG image). */
  image?: string;
  imageAlt?: string;
}): Metadata {
  const url = `${SITE_URL}${opts.path}`;
  const image = opts.image ?? OG_IMAGE;
  const imageAlt = opts.imageAlt ?? "Digiroots — digital marketing agency in Kolhapur & Pune";
  return {
    title: { absolute: opts.title },
    description: opts.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en_IN",
      url,
      title: { absolute: opts.title },
      description: opts.description,
      images: [{ url: image, width: 1200, height: 630, alt: imageAlt }],
    },
    twitter: { card: "summary_large_image", title: opts.title, description: opts.description, images: [image] },
    robots: { index: true, follow: true },
  };
}
