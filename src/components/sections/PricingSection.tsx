import { pricingTiers } from "@/data/pricing";

export function PricingSection() {
  return (
    <section className="w-full bg-[#FFFFFF] scroll-mt-16" id="pricing">
      <div className="site-frame px-4 sm:px-8 lg:px-12 py-16 lg:py-24">
        <div className="max-w-2xl mx-auto text-center mb-12 lg:mb-16">
          <span className="font-label-caption text-xs uppercase tracking-widest text-[#282914] block mb-2 font-bold">
            PROJECT INVESTMENT
          </span>
          <h2 className="font-heading-section text-heading-section text-[#282914] tracking-tight mb-3">
            Custom AI solutions. Clear investment expectations.
          </h2>
          <p className="font-body-lg text-body-lg text-[#282914]/85">
            Every project is scoped around your business requirements,
            integrations and operational complexity.
          </p>
        </div>

        {/* 3 Main Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch mb-8 pt-3">
          {pricingTiers.map((tier) => (
            <div
              key={tier.title}
              className={
                tier.featured
                  ? "group rounded-2xl border-2 border-[#282914] p-7 sm:p-8 flex flex-col justify-between h-full relative shadow-md bg-[#FFFFFF] hover:-translate-y-1 hover:shadow-lg transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  : "group rounded-2xl border border-[#000000]/12 p-7 sm:p-8 flex flex-col justify-between h-full relative shadow-xs bg-[#F2F2F2]/75 hover:-translate-y-1 hover:bg-[#FFFFFF] hover:border-[#282914]/50 hover:shadow-md transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)]"
              }
            >
              {tier.badge && (
                <span className="absolute -top-3.5 left-6 px-3.5 py-1 rounded-full bg-[#c9c8a9] text-[#282914] border border-[#282914]/20 font-label-caption text-[10px] font-bold uppercase tracking-wider shadow-xs">
                  {tier.badge}
                </span>
              )}

              <div>
                <h3 className="font-heading-card text-xl font-semibold text-[#282914] mb-3">
                  {tier.title}
                </h3>

                <div className="flex items-baseline gap-2">
                  <span className="font-heading-section text-3xl sm:text-4xl font-bold tracking-tight text-[#282914]">
                    {tier.price}
                  </span>
                  <span className="text-xs font-mono uppercase text-[#282914]/65">
                    {tier.currency}
                  </span>
                </div>

                <p className="font-body-md text-[13px] font-semibold text-[#282914] mt-3 mb-2">
                  {tier.summary}
                </p>

                <p className="font-body-md text-[13.5px] text-[#282914]/70 mb-6 leading-relaxed">
                  {tier.description}
                </p>

                <ul className="divide-y divide-[#000000]/10 border-t border-[#000000]/10 font-body-md text-[13.5px] text-[#282914]/85 mb-8">
                  {tier.features.map((feat) => (
                    <li key={feat} className="py-3 flex items-start gap-2.5">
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
                        className="shrink-0 mt-0.5 text-[#282914]"
                        aria-hidden="true"
                      >
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                      <span className="leading-snug">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#contact"
                className={
                  tier.featured
                    ? "inline-flex items-center justify-center gap-2 px-6 h-11 rounded-lg bg-[#282914] text-[#F2F2F2] border border-[#282914] font-label-btn text-sm font-semibold hover:bg-[#000000] transition-all shadow-sm w-full active:scale-[0.98]"
                    : "inline-flex items-center justify-center gap-2 px-6 h-11 rounded-lg bg-[#FFFFFF] text-[#282914] border border-[#000000]/15 font-label-btn text-sm font-semibold hover:bg-[#F2F2F2] hover:border-[#282914]/40 transition-all shadow-xs w-full active:scale-[0.98]"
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
        <div className="p-6 sm:p-8 rounded-2xl border border-[#000000]/12 bg-[#F2F2F2]/75 shadow-xs flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 mb-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="px-2.5 py-0.5 rounded-full bg-[#FFFFFF] border border-[#000000]/12 font-label-caption text-[10px] font-bold uppercase tracking-wider text-[#282914]">
                CUSTOM QUOTATION
              </span>
              <h3 className="font-heading-card text-xl font-semibold text-[#282914]">
                Enterprise AI Systems
              </h3>
            </div>
            <p className="font-body-md text-sm text-[#282914]/80 leading-relaxed">
              For complex integrations, multi-location operations, dedicated
              infrastructure, advanced security requirements and formal
              service-level agreements.
            </p>
          </div>
          <a
            href="#contact"
            className="group inline-flex items-center justify-center gap-2 px-6 h-11 rounded-lg bg-[#282914] text-[#F2F2F2] border border-[#282914] font-label-btn text-sm font-semibold hover:bg-[#000000] transition-colors shadow-xs shrink-0"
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
        <div className="p-5 rounded-2xl border border-[#000000]/10 bg-[#F2F2F2]/55 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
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
              className="shrink-0 mt-0.5 text-[#282914]"
              aria-hidden="true"
            >
              <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
            <p className="font-body-md text-xs sm:text-sm text-[#282914]/85">
              AI model usage, telephony, messaging, infrastructure consumption
              and third-party software fees are billed separately according to
              actual usage and agreed pricing.
            </p>
          </div>
          <p className="font-label-caption text-[11px] uppercase tracking-wider text-[#282914]/70 shrink-0">
            Final quotations depend on discovery, technical feasibility and
            implementation scope.
          </p>
        </div>
      </div>
    </section>
  );
}
