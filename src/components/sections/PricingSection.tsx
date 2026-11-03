import { pricingTiersData } from "@/data/pricing";
import { cn } from "@/lib/utils";

export function PricingSection() {
  return (
    <section
      className="w-full px-4 sm:px-6 lg:px-8 py-16 lg:py-20 border-b border-[#000000]"
      id="pricing"
    >
      <div className="max-w-[1240px] mx-auto">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <span className="font-mono text-xs uppercase tracking-widest text-[#282914] block mb-2 font-bold">
            TRANSPARENT ENGAGEMENT & SCOPES
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#282914] tracking-tight mb-3 leading-[1.15]">
            Clear models. Predictable investment.
          </h2>
          <p className="text-base sm:text-lg text-[#282914]/85 leading-relaxed">
            Every project is scoped and agreed in writing before code begins. Choose
            the engagement structure that aligns with your timeline, internal team,
            and business objectives.
          </p>
        </div>

        {/* 3 Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {pricingTiersData.map((tier) => (
            <div
              key={tier.id}
              className={cn(
                "rounded-sm border border-[#000000] p-6 sm:p-8 flex flex-col justify-between h-full relative transition-shadow",
                tier.featured
                  ? "bg-[#FFFFFF] ring-2 ring-[#282914] shadow-md"
                  : "bg-[#FFFFFF] shadow-xs"
              )}
            >
              <div>
                {/* Header Tag */}
                <div className="flex items-center justify-between border-b border-[#000000]/15 pb-4 mb-6">
                  <span
                    className={cn(
                      "px-2.5 py-0.5 rounded-sm font-mono text-[10px] font-bold uppercase tracking-wider",
                      tier.featured
                        ? "bg-[#282914] text-[#F2F2F2]"
                        : "border border-[#000000] bg-[#F2F2F2] text-[#282914]"
                    )}
                  >
                    {tier.badge}
                  </span>
                  <span className="font-mono text-xs uppercase tracking-widest text-[#282914]/70">
                    {tier.number}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-[#282914] mb-2">
                  {tier.title}
                </h3>
                <p className="text-sm text-[#282914]/80 mb-6 leading-relaxed">
                  {tier.description}
                </p>

                {/* Price Display */}
                <div className="border-t border-b border-[#000000]/10 py-4 mb-6">
                  <div className="text-3xl font-bold text-[#282914]">
                    {tier.price}
                    {tier.priceSuffix && (
                      <span className="text-base font-normal text-[#282914]/70">
                        {tier.priceSuffix}
                      </span>
                    )}
                  </div>
                  <span className="font-mono text-xs uppercase tracking-wider text-[#282914]/70">
                    {tier.priceSubtitle}
                  </span>
                </div>

                {/* Features List */}
                <ul className="flex flex-col gap-3 text-sm text-[#282914] mb-8">
                  {tier.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2.5">
                      <span className="material-symbols-outlined text-[16px] mt-0.5 text-[#282914] shrink-0">
                        check_box
                      </span>
                      <span className="leading-snug">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <a
                href={tier.ctaHref}
                className={cn(
                  "inline-flex items-center justify-center gap-2 px-6 h-11 rounded-sm border border-[#000000] font-semibold text-sm transition-colors shadow-xs w-full",
                  tier.featured
                    ? "bg-[#282914] text-[#F2F2F2] hover:bg-[#000000]"
                    : "bg-[#F2F2F2] text-[#282914] hover:bg-[#282914] hover:text-[#F2F2F2]"
                )}
              >
                <span>{tier.ctaLabel}</span>
                <span className="material-symbols-outlined text-[16px]">
                  arrow_forward
                </span>
              </a>
            </div>
          ))}
        </div>

        {/* Advisory Guarantee Strip */}
        <div className="p-6 rounded-sm border border-[#000000] bg-[#FFFFFF] flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xs">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-[20px] text-[#282914]">
              verified_user
            </span>
            <p className="text-sm text-[#282914] font-medium leading-relaxed">
              No surprise invoices. Every sprint begins with written deliverables,
              exclusions, and confirmed milestones.
            </p>
          </div>
          <p className="font-mono text-xs uppercase tracking-wider text-[#282914]/70 shrink-0">
            Custom enterprise or RFP requirements? We provide tailored SOW upon discovery.
          </p>
        </div>
      </div>
    </section>
  );
}

