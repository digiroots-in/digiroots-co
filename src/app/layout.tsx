import type { Metadata } from "next";
import { Bebas_Neue, Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { CursorDotTrail } from "@/components/framer/CursorDotTrail";
import { SmoothScroll } from "@/components/SmoothScroll";
import { StructuredData } from "@/components/StructuredData";
import { GoogleTagManager, GoogleTagManagerNoScript } from "@/components/seo/GoogleTagManager";
import { MobileCtaBar } from "@/components/seo/MobileCtaBar";
import { SITE_URL, OG_IMAGE } from "@/lib/seo";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const inter = Inter({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  weight: ["700"],
  subsets: ["latin"],
  variable: "--font-logo",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Digital Marketing Agency in Kolhapur | Digiroots",
    template: "%s | Digiroots",
  },
  description:
    "Digiroots is a digital marketing agency in Kolhapur & Pune: website development, social media marketing, branding, reels and Meta Ads for local businesses.",
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: "website", siteName: "Digiroots", locale: "en_IN", url: SITE_URL,
    title: "Digital Marketing Agency in Kolhapur | Digiroots",
    description: "Website development, social media marketing, branding and performance marketing in Kolhapur & Pune.",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Digiroots — digital marketing agency in Kolhapur & Pune" }],
  },
  twitter: { card: "summary_large_image", images: [OG_IMAGE] },
  robots: { index: true, follow: true },
  // Search Console: set NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION, or verify via DNS (preferred).
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${inter.variable} ${plusJakarta.variable}`}
    >
      <body className="bg-white text-black antialiased selection:bg-[#7ae559] selection:text-[#08330d]">
        <GoogleTagManagerNoScript />
        <GoogleTagManager />
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-[#7ae559] focus:text-black focus:px-4 focus:py-2 font-semibold">Skip to content</a>
        <SmoothScroll />
        <CursorDotTrail
          color="#000000"
          colorInverted="#ffffff"
          size={10}
          hoverSize={42}
          borderWidth={1.5}
        />
        <StructuredData>{children}</StructuredData>
        <MobileCtaBar />
      </body>
    </html>
  );
}
