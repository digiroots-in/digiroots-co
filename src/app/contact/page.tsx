import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HireUsForm } from "@/components/HireUsForm";

export const metadata: Metadata = {
  title: "Contact — Digiroots | Hire Us for Your Next Project",
  description:
    "Ready to grow your brand? Hire Digiroots for web design, branding, social media, and performance marketing. We reply within 24 hours. hello@digiroots.co",
};

export default function ContactPage() {
  return (
    <div id="top" className="min-h-screen bg-white text-black">
      <Navbar />

      <main>
        <section className="w-full px-[20px] md:px-[30px] pt-[140px] xl:pt-[194px] pb-[42px] flex flex-col gap-20">
          <div className="px-[20px] md:px-[30px] max-w-[1296px] w-full mx-auto flex flex-col gap-4">
            <p className="text-[14px] font-semibold leading-[23.8px] tracking-[-0.5px] uppercase text-[#08330d]">
              [ CONTACT ]
            </p>
            <h1 className="font-display text-[194px] xl:text-[250px] leading-[0.95] tracking-[-2px] uppercase text-black m-0">
              HIRE US
            </h1>
          </div>
          <HireUsForm />
        </section>
      </main>

      <Footer />
    </div>
  );
}
