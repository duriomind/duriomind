"use client";

import { pricingTiers } from "@/data/pricing";

function getTierServiceKey(title: string): string {
  const lower = title.toLowerCase();
  if (lower.includes("chat")) return "chat";
  if (lower.includes("voice")) return "voice";
  return "system";
}

export function PricingSection() {
  return (
    <section className="w-full bg-[#F4F7FA] scroll-mt-16" id="pricing">
      <div className="site-frame px-4 sm:px-8 lg:px-12 py-16 lg:py-24">
        <div className="max-w-2xl mx-auto text-center mb-12 lg:mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#6594AA]/15 border border-[#19446A]/20 font-label-caption text-[11px] uppercase tracking-widest text-[#19446A] mb-3 font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#19446A]" />
            09 · PRICING AND INVESTMENT
          </span>
          <h2 className="font-heading-section text-heading-section text-[#071B2B] tracking-tight mb-3">
            Implementation fees, managed services and usage costs.
          </h2>
          <p className="font-body-lg text-body-lg text-[#071B2B]/80">
            Every project is scoped around your business requirements,
            integrations and operational complexity—with third-party usage
            billed directly to you.
          </p>
        </div>

        {/* 3 Main Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch mb-8 pt-4">
          {pricingTiers.map((tier) => (
            <div
              key={tier.title}
              className={
                tier.featured
                  ? "group rounded-2xl border-2 border-[#19446A] p-7 sm:p-8 flex flex-col justify-between h-full relative shadow-[0_14px_36px_-14px_rgba(25,68,106,0.22)] bg-[#FFFFFF] hover:-translate-y-1 hover:border-[#11503F] hover:shadow-[0_18px_40px_-14px_rgba(17,80,63,0.26)] transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  : "group rounded-2xl border-2 border-[#071B2B]/12 p-7 sm:p-8 flex flex-col justify-between h-full relative shadow-xs bg-[#FFFFFF] hover:-translate-y-1 hover:border-[#11503F] hover:shadow-md transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)]"
              }
            >
              {tier.badge && (
                <span className="absolute -top-3.5 left-6 px-3.5 py-1 rounded-full bg-[#19446A] text-[#FFFFFF] border border-[#071B2B]/20 font-label-caption text-[10px] font-bold uppercase tracking-wider shadow-xs">
                  {tier.badge}
                </span>
              )}

              <div>
                <h3 className="font-heading-card text-lg lg:text-[17px] xl:text-[19px] font-semibold text-[#071B2B] mb-3 lg:min-h-[3.5rem] leading-snug">
                  {tier.title}
                </h3>

                <div className="flex items-baseline gap-2">
                  <span className="font-heading-section text-3xl sm:text-4xl font-bold tracking-tight text-[#071B2B]">
                    {tier.price}
                  </span>
                  <span className="text-xs font-mono uppercase text-[#19446A]">
                    {tier.currency}
                  </span>
                </div>

                <p className="font-body-md text-[13px] font-semibold text-[#071B2B] mt-3 mb-2 lg:min-h-[2.5rem]">
                  {tier.summary}
                </p>

                <p className="font-body-md text-[13.5px] text-[#071B2B]/70 mb-6 leading-relaxed lg:min-h-[4.25rem]">
                  {tier.description}
                </p>

                <ul className="divide-y divide-[#071B2B]/10 border-t border-[#071B2B]/10 font-body-md text-[13.5px] text-[#071B2B]/85 mb-8">
                  {tier.features.map((feat) => (
                    <li key={feat} className="py-3 flex items-start gap-2.5">
                      <span
                        className={
                          tier.featured
                            ? "w-4 h-4 rounded-full bg-[#19446A]/15 border border-[#19446A]/25 flex items-center justify-center shrink-0 mt-0.5 text-[#19446A]"
                            : "w-4 h-4 rounded-full bg-[#FFFFFF] border border-[#071B2B]/15 flex items-center justify-center shrink-0 mt-0.5 text-[#071B2B]"
                        }
                      >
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
                      <span className="leading-snug">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#contact"
                onClick={() => {
                  window.dispatchEvent(
                    new CustomEvent("duriomind:select-service", {
                      detail: {
                        service: getTierServiceKey(tier.title),
                        tab: "brief",
                      },
                    })
                  );
                }}
                className={
                  tier.featured
                    ? "inline-flex items-center justify-center gap-2 px-6 h-11 rounded-lg bg-[#19446A] text-[#FFFFFF] border border-[#19446A] font-label-btn text-sm font-semibold hover:bg-[#11503F] hover:border-[#11503F] hover:text-[#FFFFFF] transition-all shadow-sm w-full active:scale-[0.98]"
                    : "inline-flex items-center justify-center gap-2 px-6 h-11 rounded-lg bg-[#FFFFFF] text-[#071B2B] border border-[#071B2B]/15 font-label-btn text-sm font-semibold hover:bg-[#11503F] hover:text-[#FFFFFF] hover:border-[#11503F] transition-all shadow-xs w-full active:scale-[0.98]"
                }
              >
                <span>Request a Custom Proposal</span>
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
          ))}
        </div>

        {/* Enterprise AI Systems Banner */}
        <div className="p-6 sm:p-8 rounded-2xl border border-[#071B2B]/12 bg-[#FFFFFF] shadow-xs flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 mb-6">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2.5 mb-2">
              <span className="whitespace-nowrap shrink-0 px-2.5 py-0.5 rounded-full bg-[#071B2B] border border-[#19446A] font-label-caption text-[10px] font-bold uppercase tracking-wider text-[#FFFFFF]">
                CUSTOM QUOTATION
              </span>
              <h3 className="font-heading-card text-xl font-semibold text-[#071B2B]">
                Enterprise AI Systems
              </h3>
            </div>
            <p className="font-body-md text-sm text-[#071B2B]/80 leading-relaxed">
              For complex integrations, multi-location operations, dedicated
              infrastructure, advanced security requirements and formal
              service-level agreements.
            </p>
          </div>
          <a
            href="#contact"
            onClick={() => {
              window.dispatchEvent(
                new CustomEvent("duriomind:select-service", {
                  detail: { service: "enterprise", tab: "brief" },
                })
              );
            }}
            className="group inline-flex items-center justify-center gap-2 px-6 h-11 rounded-lg bg-[#071B2B] text-[#FFFFFF] border border-[#071B2B] font-label-btn text-sm font-semibold hover:bg-[#11503F] hover:border-[#11503F] hover:text-[#FFFFFF] transition-colors shadow-xs shrink-0"
          >
            <span>Request a Custom Proposal</span>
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

        {/* Pricing Note */}
        <div className="p-5 rounded-2xl border border-[#071B2B]/10 bg-[#F4F7FA]/65 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <span className="w-7 h-7 rounded-lg bg-[#6594AA]/20 border border-[#19446A]/20 flex items-center justify-center shrink-0 text-[#19446A]">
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
                aria-hidden="true"
              >
                <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </span>
            <p className="font-body-md text-xs sm:text-sm text-[#071B2B]/85">
              AI model usage, telephony, messaging, infrastructure consumption
              and third-party software fees are billed separately according to
              actual usage and agreed pricing.
            </p>
          </div>
          <p className="font-label-caption text-[11px] uppercase tracking-wider text-[#071B2B]/70 shrink-0">
            Final quotations depend on discovery, technical feasibility and
            implementation scope.
          </p>
        </div>
      </div>
    </section>
  );
}
