import { clientStagesData } from "@/data/process";
import { Icon } from "@/components/ui/icon";

export function ClientExperienceSection() {
  return (
    <section
      className="w-full px-4 sm:px-6 lg:px-12 py-16 lg:py-24 border-b border-[#000000] scroll-mt-16"
      id="experience"
    >
      <div className="max-w-[1240px] mx-auto">
        {/* Section Header */}
        <div className="max-w-2xl mb-12 lg:mb-16">
          <span className="font-label-caption text-xs uppercase tracking-widest text-[#282914] block mb-2 font-bold">
            THE CLIENT EXPERIENCE
          </span>
          <h2 className="font-heading-section text-heading-section text-[#282914] tracking-tight mb-3">
            Clear expectations. Visible progress. A proper handover.
          </h2>
          <p className="font-body-lg text-body-lg text-[#282914]/90">
            A good project is not only about the final interface. It is also about
            knowing what is included, what happens next and how the work will be delivered.
          </p>
        </div>

        {/* 3 Horizontal Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-16">
          {clientStagesData.map((stage) => (
            <div
              key={stage.stage}
              className="p-7 sm:p-8 rounded bg-[#FFFFFF] border border-[#000000] flex flex-col justify-between shadow-xs hover:border-[#282914] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#000000]/20 pb-3 mb-4">
                  <span className="font-label-caption text-xs uppercase font-bold text-[#282914]">
                    {stage.stage}
                  </span>
                  <span className="font-label-caption text-[11px] uppercase tracking-wider text-[#282914]/70">
                    {stage.timing}
                  </span>
                </div>
                <h3 className="font-heading-card text-heading-card text-[#282914] mb-3">
                  {stage.title}
                </h3>
                <p className="font-body-md text-body-md text-[#282914] leading-relaxed">
                  {stage.description}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-[#000000]/20 text-xs text-[#282914] font-label-caption">
                {stage.guarantee}
              </div>
            </div>
          ))}
        </div>

        {/* Client Reviews Editorial Sub-section */}
        <div className="pt-8 border-t border-[#000000]/20">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-4">
            <div>
              <h3 className="font-heading-sub text-heading-sub text-[#282914] uppercase tracking-wide">
                What clients say
              </h3>
              <p className="font-body-md text-sm text-[#282914]/85">
                Direct accounts from teams we collaborate with.
              </p>
            </div>
            <span className="font-label-caption text-xs uppercase tracking-widest text-[#282914] border border-[#000000] px-2.5 py-1 rounded bg-[#FFFFFF] self-start">
              Integrity Policy
            </span>
          </div>

          {/* Authentic Note Frame strictly required */}
          <div className="p-8 rounded border border-[#000000] bg-[#FFFFFF] flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xs">
            <div className="max-w-xl">
              <Icon name="format_quote" size={32} className="text-[#282914] mb-2" />
              <p className="font-body-lg text-body-lg italic text-[#282914] mb-3 font-medium">
                &ldquo;Client feedback will be shared here with permission.&rdquo;
              </p>
              <p className="font-label-caption text-xs uppercase tracking-wider text-[#282914]/70">
                We do not publish placeholder endorsements or synthetic star metrics.
              </p>
            </div>

            <div className="border-t md:border-t-0 md:border-l border-[#000000]/20 pt-4 md:pt-0 md:pl-8 flex flex-col gap-1.5 min-w-[220px]">
              <div className="font-label-caption text-xs uppercase tracking-wider text-[#282914]/60">
                Verified Entry Slot
              </div>
              <div className="font-body-md text-sm font-bold text-[#282914]">
                [ Client Name ]
              </div>
              <div className="font-body-md text-xs text-[#282914]/80">
                [ Organization / Industry ]
              </div>
              <div className="font-label-caption text-[11px] uppercase tracking-wide text-[#282914] border border-[#000000]/40 px-2 py-0.5 rounded self-start mt-1 bg-[#F2F2F2]">
                [ Project Scope ]
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
