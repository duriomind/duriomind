"use client";

import * as React from "react";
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
        className="w-full py-5 sm:py-6 flex items-center justify-between text-left group cursor-pointer focus:outline-none"
        aria-expanded={isOpen}
      >
        <span className="text-base sm:text-lg font-semibold text-[#282914] pr-4 group-hover:text-[#000000] transition-colors">
          {question}
        </span>
        <span
          className={cn(
            "material-symbols-outlined text-[22px] text-[#282914] shrink-0 transition-transform duration-200",
            isOpen && "rotate-45"
          )}
        >
          {isOpen ? "close" : "add"}
        </span>
      </button>
      <div
        className={cn(
          "overflow-hidden transition-all duration-200 text-sm sm:text-base text-[#282914]/85 leading-relaxed font-normal",
          isOpen ? "max-h-96 pb-6 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        {answer}
      </div>
    </div>
  );
}

