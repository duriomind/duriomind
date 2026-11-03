import { industriesData } from "@/data/industries";
import { Icon } from "@/components/ui/icon";

export function IndustriesSection() {
  return (
    <section className="w-full px-4 sm:px-6 lg:px-12 py-16 lg:py-24 border-b border-[#000000]">
      <div className="max-w-[1240px] mx-auto">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 lg:mb-16">
          <span className="font-label-caption text-xs uppercase tracking-widest text-[#282914] block mb-2 font-bold">
            BUILT FOR REAL WORKFLOWS
          </span>
          <h2 className="font-heading-section text-heading-section text-[#282914] tracking-tight mb-3">
            Technology should fit the business—not the other way around.
          </h2>
          <p className="font-body-lg text-body-lg text-[#282914]/90">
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
              className="p-6 rounded bg-[#FFFFFF] border border-[#000000] flex flex-col justify-between h-full shadow-xs hover:border-[#282914] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#000000]/20 pb-3 mb-4">
                  <span className="font-label-caption text-[11px] uppercase font-bold text-[#282914]">
                    {ind.sector}
                  </span>
                  <Icon
                    name={ind.icon}
                    size={20}
                    className="text-[#282914]"
                  />
                </div>
                <h4 className="font-heading-sub text-heading-sub text-[#282914] mb-2 leading-snug">
                  {ind.title}
                </h4>
                <p className="font-body-md text-sm text-[#282914]/85 leading-relaxed">
                  {ind.description}
                </p>
              </div>

              <div className="pt-4 mt-6 border-t border-[#000000]/20 flex items-center justify-between">
                <span className="font-label-caption text-[11px] uppercase tracking-wider text-[#282914] font-medium">
                  {ind.tag}
                </span>
                <Icon
                  name="arrow_forward"
                  size={16}
                  className="text-[#282914]"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
