import { whyUsData } from "@/data/why-us";

export function WhyUsSection() {
  return (
    <section
      className="w-full px-4 sm:px-6 lg:px-8 py-16 lg:py-20 border-b border-[#000000]"
      id="why"
    >
      <div className="max-w-[1240px] mx-auto">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <span className="font-mono text-xs uppercase tracking-widest text-[#282914] block mb-2 font-bold">
            WHY DURIOMIND
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#282914] tracking-tight mb-3 leading-[1.15]">
            Good work starts with clear thinking.
          </h2>
          <p className="text-base sm:text-lg text-[#282914]/85 leading-relaxed">
            We keep the work understandable and the decisions practical—from the
            first conversation to the final handover.
          </p>
        </div>

        {/* 4 Pillars 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {whyUsData.map((pillar) => (
            <div
              key={pillar.number}
              className="p-6 sm:p-8 rounded-sm bg-[#FFFFFF] border border-[#000000] shadow-xs hover:border-[#282914] transition-colors"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-xs bg-[#282914] text-[#F2F2F2]">
                  {pillar.number}
                </span>
                <h4 className="text-xl font-bold text-[#282914] tracking-tight">
                  {pillar.title}
                </h4>
              </div>
              <p className="text-sm sm:text-base text-[#282914]/85 leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

