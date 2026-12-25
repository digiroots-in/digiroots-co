"use client";

import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";

const PROJECT_TYPES = [
  "WEB DESIGN & DEVELOPMENT",
  "SOCIAL MEDIA & CREATIVES",
  "BRANDING & GROWTH",
  "FULL PACKAGE",
];

const BUDGETS = [
  "UNDER ₹25,000",
  "₹25,000 – ₹75,000",
  "₹75,000 – ₹2,00,000",
  "₹2,00,000+",
  "NOT SURE YET",
];

const FIELD_CLASS =
  "w-full h-[52px] bg-[#f2f7f2] border border-transparent px-4 text-[16px] font-normal text-black placeholder:text-[#2f332f]/50 placeholder:uppercase outline-none focus:border-[#08330d] focus:bg-white transition-colors duration-300";

export function HireUsForm() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const company = String(data.get("company") ?? "").trim();
    const projectType = String(data.get("projectType") ?? "").trim();
    const budget = String(data.get("budget") ?? "").trim();
    const brief = String(data.get("brief") ?? "").trim();

    const subject = encodeURIComponent(
      `NEW PROJECT LEAD — ${name || "UNKNOWN"} — ${projectType || "GENERAL"}`
    );
    const body = encodeURIComponent(
      [
        `NAME: ${name}`,
        `EMAIL: ${email}`,
        `PHONE: ${phone}`,
        `COMPANY / BRAND: ${company}`,
        `PROJECT TYPE: ${projectType}`,
        `BUDGET: ${budget}`,
        "",
        "PROJECT BRIEF:",
        brief,
      ].join("\n")
    );

    window.location.href = `mailto:hello@digiroots.co?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section
      aria-label="Start a project"
      className="w-full bg-white px-[20px] md:px-[30px] pt-[56px] md:pt-[80px] pb-[80px] md:pb-[114px]"
    >
      <div className="max-w-[1296px] mx-auto flex flex-col gap-10 md:gap-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-3">
            <p className="text-[13px] md:text-[14px] font-semibold leading-[22px] md:leading-[23.8px] tracking-[-0.5px] uppercase text-[#08330d]">
              Start a project
            </p>
            <h2 className="font-display text-[40px] md:text-[48px] xl:text-[92px] leading-[1] tracking-[normal] md:tracking-[-1px] xl:tracking-[-2px] uppercase text-black">
              Tell us what you&apos;re building
            </h2>
          </div>
          <span className="text-[13px] font-semibold tracking-[-0.4px] uppercase text-[#2f332f] hidden md:inline">
            Tell us about your brand — we reply within one working day
          </span>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6"
        >
          <div className="flex flex-col gap-2">
            <label
              htmlFor="hire-name"
              className="text-[14px] font-semibold leading-[23.8px] tracking-[-0.5px] uppercase text-[#08330d]"
            >
              YOUR NAME *
            </label>
            <input
              id="hire-name"
              name="name"
              type="text"
              required
              placeholder="FULL NAME"
              className={FIELD_CLASS}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="hire-email"
              className="text-[14px] font-semibold leading-[23.8px] tracking-[-0.5px] uppercase text-[#08330d]"
            >
              EMAIL *
            </label>
            <input
              id="hire-email"
              name="email"
              type="email"
              required
              placeholder="NAME@COMPANY.COM"
              className={FIELD_CLASS}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="hire-phone"
              className="text-[14px] font-semibold leading-[23.8px] tracking-[-0.5px] uppercase text-[#08330d]"
            >
              PHONE / WHATSAPP
            </label>
            <input
              id="hire-phone"
              name="phone"
              type="tel"
              placeholder="+91 00000 00000"
              className={FIELD_CLASS}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="hire-company"
              className="text-[14px] font-semibold leading-[23.8px] tracking-[-0.5px] uppercase text-[#08330d]"
            >
              COMPANY / BRAND
            </label>
            <input
              id="hire-company"
              name="company"
              type="text"
              placeholder="BRAND NAME"
              className={FIELD_CLASS}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="hire-project-type"
              className="text-[14px] font-semibold leading-[23.8px] tracking-[-0.5px] uppercase text-[#08330d]"
            >
              PROJECT TYPE
            </label>
            <select
              id="hire-project-type"
              name="projectType"
              defaultValue={PROJECT_TYPES[0]}
              className={`${FIELD_CLASS} uppercase cursor-pointer`}
            >
              {PROJECT_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="hire-budget"
              className="text-[14px] font-semibold leading-[23.8px] tracking-[-0.5px] uppercase text-[#08330d]"
            >
              BUDGET
            </label>
            <select
              id="hire-budget"
              name="budget"
              defaultValue={BUDGETS[0]}
              className={`${FIELD_CLASS} uppercase cursor-pointer`}
            >
              {BUDGETS.map((budget) => (
                <option key={budget} value={budget}>
                  {budget}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2 flex flex-col gap-2">
            <label
              htmlFor="hire-brief"
              className="text-[14px] font-semibold leading-[23.8px] tracking-[-0.5px] uppercase text-[#08330d]"
            >
              PROJECT BRIEF *
            </label>
            <textarea
              id="hire-brief"
              name="brief"
              required
              rows={5}
              placeholder="TELL US ABOUT YOUR GOALS, TIMELINE AND VISION"
              className="w-full bg-[#f2f7f2] border border-transparent p-4 text-[16px] font-normal text-black placeholder:text-[#2f332f]/50 placeholder:uppercase outline-none focus:border-[#08330d] focus:bg-white transition-colors duration-300 resize-y"
            />
          </div>

          <div className="md:col-span-2 flex flex-col sm:flex-row sm:items-center gap-4">
            <button
              type="submit"
              className="w-[190px] h-[52px] bg-[#08330d] text-white px-[22px] inline-flex items-center justify-center gap-[6px] text-[16px] font-medium tracking-[-0.5px] uppercase hover:bg-[#7ae559] hover:text-black transition-colors duration-300 cursor-pointer"
            >
              SEND BRIEF <ArrowUpRight className="w-4 h-4" />
            </button>
            {sent && (
              <p className="text-[14px] font-semibold leading-[23.8px] tracking-[-0.5px] uppercase text-[#08330d]">
                THANK YOU — YOUR EMAIL DRAFT IS OPEN. WE’LL REPLY WITHIN 24 HOURS.
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}