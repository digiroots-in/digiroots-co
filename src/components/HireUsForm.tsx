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
  "w-full h-[52px] bg-mint-50 border-2 border-transparent px-4 text-[16px] font-normal text-ink placeholder:text-leaf-600 placeholder:uppercase outline-none focus:border-lime-500 focus:bg-paper transition-colors duration-300";

export function HireUsForm({ hideHeader = false }: { hideHeader?: boolean }) {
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
      id="hire-us"
      className="page-shell w-full bg-pine-950 text-paper section-y" data-cursor-theme="dark"
    >
      <div className="page-container flex flex-col gap-6 md:gap-8">
        {!hideHeader && (
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div className="flex min-w-0 flex-col gap-3">
            <p className="m-0 text-[13px] md:text-[14px] font-semibold leading-[22px] md:leading-[23.8px] tracking-[-0.5px] uppercase text-lime-500">
              [ START A PROJECT ]
            </p>
            <h2 className="m-0 display-2 text-paper">
              HIRE US
            </h2>
          </div>
          <span className="hidden shrink-0 pt-1 text-right text-[13px] font-semibold leading-[22px] tracking-[-0.4px] uppercase text-sage-300 md:inline">
            [ TELL US ABOUT YOUR BRAND — WE REPLY WITHIN 24 HOURS ]
          </span>
        </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6"
        >
          <div className="flex flex-col gap-2">
            <label
              htmlFor="hire-name"
              className="text-[14px] font-semibold leading-[23.8px] tracking-[-0.5px] uppercase text-sage-300"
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
              className="text-[14px] font-semibold leading-[23.8px] tracking-[-0.5px] uppercase text-sage-300"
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
              className="text-[14px] font-semibold leading-[23.8px] tracking-[-0.5px] uppercase text-sage-300"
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
              className="text-[14px] font-semibold leading-[23.8px] tracking-[-0.5px] uppercase text-sage-300"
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
              className="text-[14px] font-semibold leading-[23.8px] tracking-[-0.5px] uppercase text-sage-300"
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
              className="text-[14px] font-semibold leading-[23.8px] tracking-[-0.5px] uppercase text-sage-300"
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
              className="text-[14px] font-semibold leading-[23.8px] tracking-[-0.5px] uppercase text-sage-300"
            >
              PROJECT BRIEF *
            </label>
            <textarea
              id="hire-brief"
              name="brief"
              required
              rows={5}
              placeholder="TELL US ABOUT YOUR GOALS, TIMELINE AND VISION"
              className="w-full bg-mint-50 border-2 border-transparent p-4 text-[16px] font-normal text-ink placeholder:text-leaf-600 placeholder:uppercase outline-none focus:border-lime-500 focus:bg-paper transition-colors duration-300 resize-y"
            />
          </div>

          <div className="md:col-span-2 flex flex-col sm:flex-row sm:items-center gap-4">
            <button
              type="submit"
              className="btn btn-lime w-[190px] h-[52px] text-[16px] font-semibold"
            >
              SEND BRIEF <ArrowUpRight className="w-4 h-4" />
            </button>
            {sent && (
              <p className="text-[14px] font-semibold leading-[23.8px] tracking-[-0.5px] uppercase text-sage-300">
                THANK YOU — YOUR EMAIL DRAFT IS OPEN. WE’LL REPLY WITHIN 24 HOURS.
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}