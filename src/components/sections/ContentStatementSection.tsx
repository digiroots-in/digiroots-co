const STEPS = [
  {
    num: "01",
    title: "Understand",
    text: "We start with your business, your buyers and your city — what you sell, who should enquire, and what competitors are doing.",
  },
  {
    num: "02",
    title: "Create",
    text: "Website, creatives, reels and campaigns built around one clear message, in your brand's voice — English, Hindi or Marathi.",
  },
  {
    num: "03",
    title: "Publish consistently",
    text: "Marketing isn't magic; it's showing up well, every week. We plan, post and run ads on a steady calendar.",
  },
  {
    num: "04",
    title: "Measure & improve",
    text: "Calls, WhatsApp enquiries, reach and rankings — we review what worked and sharpen the next month's work.",
  },
];

export function ContentStatementSection() {
  return (
    <section id="about" className="w-full bg-[#08330d] text-white px-[20px] md:px-[30px] py-[64px] md:py-[96px]">
      <div className="max-w-[1296px] mx-auto flex flex-col gap-12">
        <div className="max-w-[860px] flex flex-col gap-4">
          <p className="text-[13px] md:text-[14px] font-bold tracking-[0.04em] uppercase text-[#7ae559] m-0">
            How we work
          </p>
          <h2 className="font-display text-[44px] md:text-[64px] xl:text-[84px] leading-[0.98] tracking-[-1px] uppercase m-0">
            Creativity, strategy &amp; consistency — in that order, every month
          </h2>
          <p className="text-[16px] md:text-[18px] leading-[29px] text-[#d5ebd3] m-0 max-w-[680px]">
            We blend creative design, clear strategy and modern technology to
            help Kolhapur and Pune brands grow online — without you chasing
            three different freelancers.
          </p>
        </div>

        <ol className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-px bg-white/15 border border-white/15 list-none m-0 p-0">
          {STEPS.map((step) => (
            <li key={step.num} className="bg-[#08330d] p-6 md:p-8 flex flex-col gap-3">
              <span className="font-display text-[36px] leading-none text-[#7ae559]">{step.num}</span>
              <h3 className="text-[18px] font-bold uppercase tracking-[-0.3px] m-0">{step.title}</h3>
              <p className="text-[15px] leading-[25px] text-[#d5ebd3] m-0">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
