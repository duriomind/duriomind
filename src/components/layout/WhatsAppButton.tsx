"use client";

import * as React from "react";
import { siteConfig } from "@/data/site-config";

export function WhatsAppButton() {
  return (
    <a
      id="floating-whatsapp-btn"
      href={siteConfig.whatsappChatHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with Duriomind on WhatsApp (${siteConfig.phoneDisplay})`}
      className="fixed bottom-5 right-5 z-50 group inline-flex items-center gap-2.5 h-12 px-4 sm:px-5 rounded-full bg-[#11503F] text-[#FFFFFF] border border-[#FFFFFF]/20 shadow-[0_10px_28px_-6px_rgba(7,27,43,0.45)] hover:bg-[#071B2B] hover:border-[#6594AA]/60 transition-all duration-200 active:scale-[0.98]"
    >
      <span className="relative flex items-center justify-center shrink-0">
        <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#25D366] ring-2 ring-[#11503F] group-hover:ring-[#071B2B]" />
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
          <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
          <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
        </svg>
      </span>
      <span className="hidden sm:inline font-label-btn text-[13px] font-semibold tracking-tight whitespace-nowrap">
        Chat on WhatsApp
      </span>
    </a>
  );
}
