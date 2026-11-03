import { pricingTiersData } from "@/data/pricing";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

export function PricingSection() {
  return (
    <section
      className="w-full px-4 sm:px-6 lg:px-12 py-16 lg:py-24 border-b border-[#000000] scroll-mt-16"
      id="pricing"
    >
      <div className="max-w-[1240px] mx-auto">
        {/* Section Header */}
        <div className="max-w-2xl mb-12 lg:mb-16">
          <span className="font-label-caption text-xs uppercase tracking-widest text-[#282914] block mb-2 font-bold">
            TRANSPARENT ENGAGEMENT &amp; SCOPES
          </span>
          <h2 className="font-heading-section text-heading-section text-[#282914] tracking-tight mb-3">
            Clear models. Predictable investment.
          </h2>
          <p className="font-body-lg text-body-lg text-[#282914]/90">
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
                "rounded border border-[#000000] p-7 sm:p-8 flex flex-col justify-between h-full relative shadow-xs",
                tier.featured ? "bg-[#F2F2F2]" : "bg-[#FFFFFF]"
              )}
            >
              <div>
                {/* Header Tag */}
                <div className="flex items-center justify-between border-b border-[#000000]/20 pb-4 mb-6">
                  <span
                    className={cn(
                      "px-2.5 py-0.5 rounded font-label-caption text-[10px] font-bold uppercase tracking-wider",
                      tier.featured
                        ? "bg-[#282914] text-[#F2F2F2]"
                        : "border border-[#000000] bg-[#F2F2F2] text-[#282914]"
                    )}
                  >
                    {tier.badge}
                  </span>
                  <span className="font-label-caption text-xs uppercase tracking-widest text-[#282914]/70">
                    {tier.number}
                  </span>
                </div>

                <h3 className="font-heading-card text-heading-card text-[#282914] mb-2">
                  {tier.title}
                </h3>
                <p className="font-body-md text-sm text-[#282914]/80 mb-6 leading-relaxed">
                  {tier.description}
                </p>

                {/* Price Box */}
                <div className="border-t border-b border-[#000000]/10 py-4 mb-6">
                  <div className="font-heading-section text-3xl font-bold text-[#282914]">
                    {tier.price}
                    {tier.priceSuffix && (
                      <span className="text-base font-normal">
                        {tier.priceSuffix}
                      </span>
                    )}
                  </div>
                  <span className="font-label-caption text-xs uppercase tracking-wider text-[#282914]/70">
                    {tier.priceSubtitle}
                  </span>
                </div>

                {/* Features List */}
                <ul className="flex flex-col gap-3 font-body-md text-sm text-[#282914] mb-8">
                  {tier.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2">
                      <Icon
                        name="check_box"
                        size={16}
                        className="mt-0.5 text-[#282914] shrink-0"
                      />
                      <span className="leading-snug">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <a
                href={tier.ctaHref}
                className="inline-flex items-center justify-center gap-2 px-6 h-11 rounded bg-[#282914] text-[#F2F2F2] border border-[#000000] font-label-btn text-label-btn hover:bg-[#000000] transition-colors shadow-sm w-full"
              >
                <span>{tier.ctaLabel}</span>
                <Icon name="arrow_forward" size={16} />
              </a>
            </div>
          ))}
        </div>

        {/* Advisory Guarantee Strip */}
        <div className="p-6 rounded border border-[#000000] bg-[#F2F2F2] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Icon
              name="verified_user"
              size={20}
              className="text-[#282914] shrink-0"
            />
            <p className="font-body-md text-sm text-[#282914] font-medium">
              No surprise invoices. Every sprint begins with written deliverables,
              exclusions, and confirmed milestones.
            </p>
          </div>
          <p className="font-label-caption text-xs uppercase tracking-wider text-[#282914]/70 shrink-0">
            Custom enterprise or RFP requirements? We provide tailored statements of work upon discovery.
          </p>
        </div>
      </div>
    </section>
  );
}
