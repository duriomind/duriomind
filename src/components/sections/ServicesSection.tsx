"use client";

import { capabilitiesData, type CapabilityItem } from "@/data/services";

function getServiceKey(icon: CapabilityItem["icon"]): string {
  switch (icon) {
    case "phone":
      return "voice";
    case "chat":
      return "chat";
    default:
      return "system";
  }
}

function CapabilityIcon({ type }: { type: CapabilityItem["icon"] }) {
  switch (type) {
    case "phone":
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="shrink-0"
          aria-hidden="true"
        >
          <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
        </svg>
      );
    case "chat":
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="shrink-0"
          aria-hidden="true"
        >
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      );
    case "workflow":
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="shrink-0"
          aria-hidden="true"
        >
          <rect width="7" height="7" x="3" y="3" rx="1" />
          <rect width="7" height="7" x="14" y="14" rx="1" />
          <path d="M10 6h4v4" />
          <path d="M14 17h-4v-4" />
        </svg>
      );
    case "plug":
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="shrink-0"
          aria-hidden="true"
        >
          <path d="M12 22v-5" />
          <path d="M9 8V2" />
          <path d="M15 8V2" />
          <path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z" />
        </svg>
      );
  }
}

export function ServicesSection() {
  return (
    <section className="w-full bg-[#FFFFFF] scroll-mt-16" id="services">
      <div className="site-frame px-4 sm:px-8 lg:px-12 py-16 lg:py-24">
        <div className="max-w-2xl mx-auto text-center mb-12 lg:mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#6594AA]/15 border border-[#19446A]/20 font-label-caption text-[11px] uppercase tracking-widest text-[#19446A] mb-3 font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#19446A]" />
            04 · OUR SOLUTIONS
          </span>
          <h2 className="font-heading-section text-heading-section text-[#071B2B] tracking-tight mb-3">
            Voice agents, chat agents, workflow automation and integrations.
          </h2>
          <p className="font-body-lg text-body-lg text-[#071B2B]/80">
            We build AI-powered systems that understand business context,
            connect with existing software and execute approved business tasks.
          </p>
        </div>

        {/* 4 Structured Editorial Capability Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6 items-stretch mb-8">
          {capabilitiesData.map((item) => (
            <a
              key={item.code}
              href="#contact"
              onClick={() => {
                window.dispatchEvent(
                  new CustomEvent("duriomind:select-service", {
                    detail: { service: getServiceKey(item.icon), tab: "brief" },
                  })
                );
              }}
              className="group rounded-2xl border border-[#071B2B]/12 bg-[#F4F7FA]/85 p-6 sm:p-8 flex flex-col justify-between h-full shadow-xs hover:-translate-y-1 hover:border-[#11503F] hover:bg-[#FFFFFF] hover:shadow-md transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.995]"
            >
              <div>
                {/* Header Bar */}
                <div className="flex items-center justify-between gap-3 pb-5 mb-5 border-b border-[#071B2B]/10">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-xl bg-[#071B2B] border border-[#19446A] flex items-center justify-center text-[#FFFFFF] group-hover:bg-[#11503F] group-hover:border-[#11503F] transition-colors duration-200">
                      <CapabilityIcon type={item.icon} />
                    </span>
                    <span className="font-label-caption text-[11px] uppercase tracking-widest font-bold text-[#071B2B]">
                      {item.code}
                    </span>
                  </div>

                  {item.indicator === "wave" && (
                    <div
                      className="flex items-center gap-1 h-5 px-2.5 rounded-full bg-[#071B2B] border border-[#19446A] opacity-90 group-hover:opacity-100 transition-opacity"
                      aria-hidden="true"
                    >
                      <span className="wave-bar w-0.5 h-2 bg-[#6594AA] rounded-full" />
                      <span className="wave-bar w-0.5 h-3.5 bg-[#FFFFFF] rounded-full" />
                      <span className="wave-bar w-0.5 h-2.5 bg-[#6594AA] rounded-full" />
                      <span className="wave-bar w-0.5 h-4 bg-[#FFFFFF] rounded-full" />
                      <span className="wave-bar w-0.5 h-2 bg-[#6594AA] rounded-full" />
                    </div>
                  )}

                  {item.indicator === "flow" && (
                    <div
                      className="flex items-center gap-1 opacity-85 group-hover:opacity-100 transition-opacity"
                      aria-hidden="true"
                    >
                      <span className="w-2 h-2 rounded-full bg-[#071B2B]" />
                      <span className="w-5 h-0.5 bg-[#071B2B]/20 overflow-hidden relative">
                        <span className="absolute inset-0 bg-[#11503F] -translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
                      </span>
                      <span className="w-2 h-2 rounded-full border border-[#19446A] bg-[#6594AA]/35 group-hover:bg-[#11503F] group-hover:border-[#11503F] transition-colors" />
                    </div>
                  )}

                  {item.badge && (
                    <span className="px-2.5 py-0.5 rounded-full bg-[#6594AA]/18 border border-[#19446A]/20 font-label-caption text-[10px] font-semibold text-[#071B2B]">
                      {item.badge}
                    </span>
                  )}
                </div>

                <h3 className="font-heading-card text-xl sm:text-2xl font-semibold text-[#071B2B] mb-2">
                  {item.title}
                </h3>
                <p className="font-body-md text-sm text-[#071B2B]/80 mb-4 leading-relaxed">
                  {item.description}
                </p>

                {/* Channel Scope Tags */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-md bg-[#FFFFFF] border border-[#071B2B]/12 font-label-caption text-[10px] font-semibold text-[#19446A]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <ul className="divide-y divide-[#071B2B]/10 border-t border-[#071B2B]/10 font-body-md text-sm text-[#071B2B]/90 mb-6">
                  {item.bullets.map((bullet) => (
                    <li key={bullet} className="py-2.5 flex items-start gap-2.5">
                      <span className="w-4 h-4 rounded-full bg-[#6594AA]/20 border border-[#19446A]/20 flex items-center justify-center shrink-0 mt-0.5 text-[#19446A]">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="10"
                          height="10"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M20 6 9 17l-5-5" />
                        </svg>
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#071B2B]/10 flex items-center justify-between text-sm font-semibold text-[#19446A] group-hover:text-[#11503F] transition-colors">
                <span>{item.ctaLabel}</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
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
              </div>
            </a>
          ))}
        </div>

        {/* Bottom Action Strip */}
        <div className="rounded-2xl border border-[#071B2B]/12 bg-[#F4F7FA] p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="text-sm text-[#071B2B]/85 font-medium">
            Need a voice agent, WhatsApp workflow, or connected system tailored
            to your stack?
          </p>
          <a
            href="#contact"
            className="group inline-flex items-center justify-center gap-2 px-6 h-11 rounded-lg bg-[#19446A] text-[#FFFFFF] border border-[#19446A] font-label-btn text-sm font-semibold hover:bg-[#11503F] hover:border-[#11503F] hover:text-[#FFFFFF] transition-all duration-200 shadow-xs active:scale-[0.98] shrink-0"
          >
            <span>Discuss Your AI Project</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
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
