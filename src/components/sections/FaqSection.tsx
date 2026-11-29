"use client";

import * as React from "react";
import { faqData } from "@/data/faq";

export function FaqSection() {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);

  return (
    <section className="w-full bg-[#F2F2F2] scroll-mt-16" id="faq">
      <div className="site-frame px-4 sm:px-8 lg:px-12 py-16 lg:py-24">
        <div className="max-w-2xl mx-auto text-center mb-12 lg:mb-16">
          <span className="font-label-caption text-xs uppercase tracking-widest text-[#282914] block mb-2 font-bold">
            FREQUENTLY ASKED QUESTIONS
          </span>
          <h2 className="font-heading-section text-heading-section text-[#282914] tracking-tight mb-3">
            Frequently Asked Questions
          </h2>
          <p className="font-body-lg text-body-lg text-[#282914]/85">
            Clear answers on how we engineer, integrate and maintain custom AI
            systems.
          </p>
        </div>

        {/* 10-Item Interactive Accordion */}
        <div
          id="faq-accordion"
          className="max-w-3xl mx-auto border-t border-[#000000]/15 flex flex-col mb-10"
        >
          {faqData.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                data-open={String(isOpen)}
                className={`border-b border-[#000000]/15 px-4 sm:px-5 rounded-xl transition-colors duration-200 ${
                  isOpen ? "bg-[#FFFFFF]" : ""
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full py-5 flex items-center justify-between text-left group cursor-pointer focus:outline-none"
                >
                  <span className="font-heading-card text-base sm:text-lg text-[#282914] font-semibold pr-4 group-hover:text-[#000000] transition-colors">
                    {item.question}
                  </span>
                  <span
                    className={`transition-transform duration-200 text-[#282914] shrink-0 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14" />
                      <path d="M12 5v14" />
                    </svg>
                  </span>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-200 text-[#282914]/85 leading-relaxed font-body-md text-sm sm:text-base ${
                    isOpen ? "max-h-96 pb-5 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  {item.answer}
                </div>
              </div>
            );
          })}
        </div>

        {/* Still have questions strip */}
        <div className="max-w-3xl mx-auto p-6 rounded-2xl bg-[#FFFFFF] border border-[#000000]/12 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left shadow-xs">
          <div>
            <h3 className="font-semibold text-base text-[#282914] mb-1">
              Still have questions?
            </h3>
            <p className="text-sm text-[#282914]/75">
              Tell us about your business and what you want to automate.
            </p>
          </div>
          <a
            href="#contact"
            className="group inline-flex items-center justify-center gap-2 px-5 h-11 rounded-lg bg-[#282914] text-[#F2F2F2] font-semibold text-sm hover:bg-[#000000] transition-colors shrink-0"
          >
            <span>Book a Discovery Call</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="shrink-0 transition-transform duration-180 group-hover:translate-x-1"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
