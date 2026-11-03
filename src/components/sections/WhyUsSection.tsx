import { whyUsData } from "@/data/why-us";

export function WhyUsSection() {
  return (
    <section
      className="w-full px-4 sm:px-6 lg:px-12 py-16 lg:py-24 border-b border-[#000000] scroll-mt-16"
      id="why"
    >
      <div className="max-w-[1240px] mx-auto">
        {/* Section Header */}
        <div className="max-w-2xl mb-12 lg:mb-16">
          <span className="font-label-caption text-xs uppercase tracking-widest text-[#282914] block mb-2 font-bold">
            WHY DURIOMIND
          </span>
          <h2 className="font-heading-section text-heading-section text-[#282914] tracking-tight mb-3">
            Good work starts with clear thinking.
          </h2>
          <p className="font-body-lg text-body-lg text-[#282914]/90">
            We keep the work understandable and the decisions practical—from the
            first conversation to the final handover.
          </p>
        </div>

        {/* 4 Value Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {whyUsData.map((pillar) => (
            <div
              key={pillar.number}
              className="p-8 rounded bg-[#FFFFFF] border border-[#000000] shadow-xs hover:border-[#282914] transition-colors"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="font-label-caption text-sm font-bold px-2 py-0.5 rounded bg-[#282914] text-[#F2F2F2]">
                  {pillar.number}
                </span>
                <h4 className="font-heading-card text-heading-card text-[#282914]">
                  {pillar.title}
                </h4>
              </div>
              <p className="font-body-md text-body-md text-[#282914]/85 leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
