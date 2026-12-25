import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HireUsForm } from "@/components/HireUsForm";

export const metadata: Metadata = pageMetadata({ title: "Contact Digiroots — Digital Marketing Agency, Kolhapur", description: "Hire Digiroots in Kolhapur & Pune for website development, social media marketing and branding. Email hello@digiroots.co — replies within 24 hours.", path: "/contact" });

export default function ContactPage() {
  return (
    <div id="top" className="min-h-screen bg-paper text-ink">
      <Navbar />

      <main>
        <section className="w-full page-top flex flex-col gap-4">
          <div className="page-shell"><div className="page-container flex flex-col gap-4">
            <p className="text-[14px] font-semibold leading-[23.8px] tracking-[-0.5px] uppercase text-pine-800">
              [ CONTACT ]
            </p>
            <h1 className="display-1 text-ink m-0">
              TALK TO US
            </h1>
          </div>
          </div>
          <HireUsForm />
        </section>
      </main>

      <Footer />
    </div>
  );
}
