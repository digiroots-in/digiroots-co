import type { Metadata } from "next";
import { Bebas_Neue, Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { CursorDotTrail } from "@/components/framer/CursorDotTrail";
import { SmoothScroll } from "@/components/SmoothScroll";
import { StructuredData } from "@/components/StructuredData";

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
  title: "digiroots. — Creative Digital Marketing & Web Studio",
  description:
    "We blend creativity, strategy, and technology to help brands grow online. Web engineering, brand identity, and performance marketing.",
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
        <SmoothScroll />
        <CursorDotTrail
          color="#000000"
          colorInverted="#ffffff"
          size={10}
          hoverSize={42}
          borderWidth={1.5}
        />
        <StructuredData>{children}</StructuredData>
      </body>
    </html>
  );
}
