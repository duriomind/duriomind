import { industriesData } from "@/data/industries";

export function IndustriesSection() {
  return (
    <section className="w-full px-4 sm:px-6 lg:px-8 py-16 lg:py-20 border-b border-[#000000]">
      <div className="max-w-[1240px] mx-auto">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <span className="font-mono text-xs uppercase tracking-widest text-[#282914] block mb-2 font-bold">
            BUILT FOR REAL WORKFLOWS
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#282914] tracking-tight mb-3 leading-[1.15]">
            Technology should fit the business—not the other way around.
          </h2>
          <p className="text-base sm:text-lg text-[#282914]/85 leading-relaxed">
            Every business has a different way of attracting customers, delivering
            a service and managing daily work. We start with your process, then
            recommend the right combination of website, software and automation.
          </p>
        </div>

        {/* 4 Industries Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {industriesData.map((ind) => (
            <div
              key={ind.sector}
              className="p-6 rounded-sm bg-[#FFFFFF] border border-[#000000] flex flex-col justify-between h-full shadow-xs hover:border-[#282914] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#000000]/15 pb-3 mb-4">
                  <span className="font-mono text-[11px] uppercase font-bold text-[#282914]">
                    {ind.sector}
                  </span>
                  <span className="material-symbols-outlined text-[#282914] text-[20px]">
                    {ind.icon}
                  </span>
                </div>
                <h4 className="text-lg font-bold text-[#282914] mb-2 leading-snug">
                  {ind.title}
                </h4>
                <p className="text-sm text-[#282914]/80 leading-relaxed">
                  {ind.description}
                </p>
              </div>

              <div className="pt-4 mt-6 border-t border-[#000000]/15 flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#282914] font-medium">
                  {ind.tag}
                </span>
                <span className="material-symbols-outlined text-[16px] text-[#282914]">
                  arrow_forward
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

