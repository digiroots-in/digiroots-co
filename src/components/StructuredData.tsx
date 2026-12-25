import type { ReactNode } from "react";
import { SITE_URL, SITE_EMAIL, SITE_PHONE_TEL, INSTAGRAM_URL, GBP_URL } from "@/lib/seo";

// Server component. Verified facts only (phone/Instagram/GBP confirmed by Ayush 24 Dec 2026); no rating/address until confirmed.
export function StructuredData({ children, breadcrumb }: {
  children?: ReactNode;
  breadcrumb?: { name: string; url: string }[];
}) {
  const business = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/#business`,
    name: "Digiroots",
    url: SITE_URL,
    image: `${SITE_URL}/opengraph-image`,
    logo: `${SITE_URL}/icon.svg`,
    email: SITE_EMAIL,
    telephone: SITE_PHONE_TEL,
    sameAs: [INSTAGRAM_URL, GBP_URL],
    hasMap: GBP_URL,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: SITE_PHONE_TEL,
      contactType: "customer service",
      email: SITE_EMAIL,
      availableLanguage: ["en", "hi", "mr"],
    },
    description:
      "Digital marketing agency and web studio in Kolhapur & Pune: website development, social media marketing, branding, reels, Meta Ads and AI solutions.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kolhapur",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    areaServed: [
      { "@type": "City", name: "Kolhapur" },
      { "@type": "City", name: "Pune" },
    ],
    openingHoursSpecification: [{
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
      opens: "10:00", closes: "18:00",
    }],
    makesOffer: [
      "Website Development", "Social Media Marketing", "Graphic Design",
      "Reels & Video Content", "Meta Ads", "Branding", "AI Solutions",
    ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
  };
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: "Digiroots",
    url: SITE_URL,
    publisher: { "@id": `${SITE_URL}/#business` },
    inLanguage: "en-IN",
  };
  const crumbs = breadcrumb?.length ? {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumb.map((b, i) => ({
      "@type": "ListItem", position: i + 1, name: b.name, item: b.url,
    })),
  } : null;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }} />
      {crumbs && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />}
      {children}
    </>
  );
}

export function FaqSchema({ faqs }: { faqs: { q: string; a: string }[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question", name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}


export function BreadcrumbSchema({ items }: { items: { name: string; url: string }[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((b, i) => ({
      "@type": "ListItem", position: i + 1, name: b.name, item: b.url,
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

// Service schema for landing pages. No offers/priceRange/rating until pricing
// and review facts are confirmed by the business.
export function ServiceSchema({ name, description, path, areaServed }: {
  name: string; description: string; path: string; areaServed: string;
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}${path}#service`,
    name,
    description,
    url: `${SITE_URL}${path}`,
    serviceType: name,
    provider: { "@id": `${SITE_URL}/#business` },
    areaServed: { "@type": "City", name: areaServed },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function ArticleSchema({ title, description, path, datePublished, dateModified, image }: {
  title: string; description: string; path: string; datePublished: string; dateModified: string; image?: string;
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${SITE_URL}${path}#article`,
    headline: title,
    description,
    url: `${SITE_URL}${path}`,
    image: `${SITE_URL}${image ?? "/opengraph-image"}`,
    datePublished,
    dateModified,
    inLanguage: "en-IN",
    author: { "@id": `${SITE_URL}/#business` },
    publisher: { "@id": `${SITE_URL}/#business` },
    mainEntityOfPage: `${SITE_URL}${path}`,
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
