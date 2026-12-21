import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function CaseStudyPage() {
  return (
    <div id="top" className="min-h-screen bg-white text-black">
      <Navbar />

      <main>
        <section className="w-full px-[20px] md:px-[30px] pt-[140px] xl:pt-[194px] pb-[42px] bg-[#08330d] text-white">
          <div className="px-[20px] md:px-[30px] max-w-[1296px] w-full mx-auto flex flex-col gap-4">
            <p className="text-[14px] font-semibold leading-[23.8px] tracking-[-0.5px] uppercase text-[#7ae559]">
              [ GROWTH IMPACT SPEED ]
            </p>
            <h1 className="font-display text-[194px] xl:text-[250px] leading-[0.95] tracking-[-2px] uppercase text-white m-0">
              CASE STUDIES
            </h1>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
