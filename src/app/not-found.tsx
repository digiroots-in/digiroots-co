import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import Link from "next/link";

export default function NotFound() {
  return (
    <div id="top" className="min-h-screen bg-white text-black flex flex-col items-center justify-center">
      <Navbar />

      <main className="flex-1 flex flex-col items-center justify-center text-center px-[20px] md:px-[30px]">
        <h1 className="font-display text-[250px] leading-[0.95] tracking-[-2px] uppercase text-black m-0">
          404
        </h1>
        <p className="text-[20px] font-medium leading-[34px] tracking-[-0.5px] uppercase text-[#2f332f] mt-8">
          PAGE NOT FOUND
        </p>
        <Link
          href="/"
          className="mt-12 inline-flex items-center gap-1 text-[18px] font-medium leading-[30.6px] tracking-[-0.4px] uppercase text-black hover:text-[#08330d] transition-colors duration-300"
        >
          BACK TO HOME
        </Link>
      </main>

      <Footer />
    </div>
  );
}
