"use client";

import * as React from "react";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

interface AccordionItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}

export function AccordionItem({
  question,
  answer,
  isOpen,
  onToggle,
}: AccordionItemProps) {
  return (
    <div className="border-b border-[#000000]">
      <button
        onClick={onToggle}
        type="button"
        className="faq-toggle w-full py-6 flex items-center justify-between text-left group cursor-pointer focus:outline-none"
        aria-expanded={isOpen}
      >
        <span className="font-heading-card text-lg text-[#282914] font-semibold pr-4 group-hover:text-[#000000] transition-colors">
          {question}
        </span>
        <span
          className={cn(
            "transition-transform duration-200 text-[#282914] shrink-0",
            isOpen && "rotate-45"
          )}
        >
          <Icon name={isOpen ? "close" : "add"} size={22} />
        </span>
      </button>
      <div
        className={cn(
          "overflow-hidden transition-all duration-200 text-[#282914] leading-relaxed font-body-md",
          isOpen ? "max-h-96 pb-6 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        {answer}
      </div>
    </div>
  );
}
