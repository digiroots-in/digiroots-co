import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import Link from "next/link";

export default function NotFound() {
  return (
    <div id="top" className="min-h-screen bg-paper text-ink flex flex-col items-center justify-center">
      <Navbar />

      <main className="page-shell flex-1 flex flex-col items-center justify-center text-center page-top section-y">
        <h1 className="display-1 text-ink m-0">
          404
        </h1>
        <p className="text-[20px] font-medium leading-[34px] tracking-[-0.5px] uppercase text-pine-950 mt-8">
          PAGE NOT FOUND
        </p>
        <Link
          href="/"
          className="btn btn-primary mt-12"
        >
          BACK TO HOME
        </Link>
      </main>

      <Footer />
    </div>
  );
}
