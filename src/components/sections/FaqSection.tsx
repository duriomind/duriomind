"use client";

import * as React from "react";
import { faqData } from "@/data/faq";
import { AccordionItem } from "@/components/ui/accordion";

export function FaqSection() {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);

  const handleToggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      className="w-full px-4 sm:px-6 lg:px-12 py-16 lg:py-24 border-b border-[#000000] scroll-mt-16"
      id="faq"
    >
      <div className="max-w-[1240px] mx-auto">
        {/* Section Header */}
        <div className="max-w-2xl mb-12 lg:mb-16">
          <span className="font-label-caption text-xs uppercase tracking-widest text-[#282914] block mb-2 font-bold">
            A FEW USEFUL ANSWERS
          </span>
          <h2 className="font-heading-section text-heading-section text-[#282914] tracking-tight mb-3">
            Before we get started.
          </h2>
          <p className="font-body-lg text-body-lg text-[#282914]/90">
            Straight answers to common questions about our working relationship,
            contracts and deliverables.
          </p>
        </div>

        {/* Interactive Accordion Container */}
        <div className="max-w-3xl border-t border-[#000000] flex flex-col">
          {faqData.map((item, index) => (
            <AccordionItem
              key={index}
              index={index}
              question={item.question}
              answer={item.answer}
              isOpen={openIndex === index}
              onToggle={() => handleToggle(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
