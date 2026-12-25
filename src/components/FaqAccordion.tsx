"use client";

import { useId, useState, type ReactNode } from "react";
import { Plus } from "lucide-react";

export interface FaqItem {
  q: string;
  a: ReactNode;
}

/**
 * Collapsible FAQ in the site's original style (top border, bold
 * question, green accent). Single-open: opening one question closes the
 * previous one. One consistent icon everywhere — a boxed Plus that
 * rotates 45deg into an x when open. Answers stay in the DOM when
 * collapsed so search engines and FAQ schema still see the full text.
 * Native <button> gives keyboard support; aria-expanded/aria-controls/
 * aria-labelledby wire question and answer together. Height animates
 * via grid-template-rows; the global reduced-motion rule collapses it.
 */
export function FaqAccordion({
  faqs,
  defaultOpenFirst = true,
}: {
  faqs: FaqItem[];
  defaultOpenFirst?: boolean;
}) {
  const baseId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const [openIndex, setOpenIndex] = useState<number | null>(
    defaultOpenFirst && faqs.length > 0 ? 0 : null,
  );

  const toggle = (index: number) =>
    setOpenIndex((prev) => (prev === index ? null : index));

  return (
    <div className="border-b border-ink/15">
      {faqs.map((faq, i) => {
        const isOpen = openIndex === i;
        const buttonId = `${baseId}-faq-button-${i}`;
        const panelId = `${baseId}-faq-panel-${i}`;
        return (
          <div key={faq.q} className="border-t border-ink/15">
            <h3 className="m-0">
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(i)}
                className="group flex w-full items-center justify-between gap-6 py-5 text-left cursor-pointer"
              >
                <span className="text-[18px] font-bold tracking-[-0.3px] text-ink transition-colors duration-300 group-hover:text-pine-800">
                  {faq.q}
                </span>
                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 shrink-0 items-center justify-center border-2 border-leaf-600 bg-mint-100 text-pine-800 transition-colors duration-300 group-hover:bg-lime-500 group-hover:border-lime-500"
                >
                  <Plus
                    className={`h-4 w-4 transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                    strokeWidth={2.4}
                  />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              inert={!isOpen}
              className={`grid transition-[grid-template-rows,opacity,visibility] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isOpen
                  ? "[grid-template-rows:1fr] opacity-100 visible"
                  : "[grid-template-rows:0fr] opacity-0 invisible"
              }`}
            >
              <div className="min-h-0 overflow-hidden">
                <div className="pb-6 pr-10 text-[16px] leading-[27px] text-pine-900">
                  {faq.a}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
