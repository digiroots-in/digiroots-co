"use client";

import type { ReactNode } from "react";

interface StructuredDataProps {
  children?: ReactNode;
  breadcrumb?: { name: string; url: string }[];
}

export function StructuredData({
  children,
  breadcrumb,
}: StructuredDataProps) {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Digiroots",
    url: "https://digiroots.co",
    logo: "https://digiroots.co/logos/digiroots.svg",
    sameAs: [
      "https://www.instagram.com/bespoke.design_/",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-00000-00000",
      contactType: "customer service",
      email: "hello@digiroots.co",
      availableLanguage: ["en", "hi"],
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kolhapur",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    areaServed: ["IN", "US"],
    description:
      "Creative digital marketing and web studio building connections that inspire growth.",
  };

  const localBusiness = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Digiroots",
    image: "https://digiroots.co/logos/digiroots.svg",
    url: "https://digiroots.co",
    telephone: "+91-00000-00000",
    email: "hello@digiroots.co",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Kolhapur / Pune",
      addressLocality: "Kolhapur",
      addressRegion: "Maharashtra",
      postalCode: "416001",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 16.7050,
      longitude: 74.2433,
    },
    priceRange: "₹",
    servesCurrency: "INR",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "10:00",
        closes: "18:00",
      },
    ],
  };

  const breadcrumbList =
    breadcrumb && breadcrumb.length
      ? {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: breadcrumb.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.name,
            item: item.url,
          })),
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
      />
      {breadcrumbList && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbList) }}
        />
      )}
      {children}
    </>
  );
}
