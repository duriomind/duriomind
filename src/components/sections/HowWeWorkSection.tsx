import { processStepsData } from "@/data/process";

export function HowWeWorkSection() {
  return (
    <section
      className="w-full px-4 sm:px-6 lg:px-12 py-16 lg:py-24 border-b border-[#000000] scroll-mt-16"
      id="process"
    >
      <div className="max-w-[1240px] mx-auto">
        {/* Section Header */}
        <div className="max-w-2xl mb-12 lg:mb-16">
          <span className="font-label-caption text-xs uppercase tracking-widest text-[#282914] block mb-2 font-bold">
            HOW WE WORK
          </span>
          <h2 className="font-heading-section text-heading-section text-[#282914] tracking-tight mb-3">
            A straightforward path from idea to launch.
          </h2>
          <p className="font-body-lg text-body-lg text-[#282914]/90">
            A clear process keeps expectations aligned, decisions visible and
            development focused on the agreed outcome.
          </p>
        </div>

        {/* 4-Step Horizontal Process */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {processStepsData.map((step) => (
            <div
              key={step.step}
              className="p-6 rounded bg-[#FFFFFF] border border-[#000000] flex flex-col justify-between shadow-xs hover:border-[#282914] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#000000]/20 pb-3 mb-4">
                  <span className="font-label-caption text-xs uppercase font-bold text-[#282914]">
                    {step.step}
                  </span>
                  <span className="font-label-caption text-xs uppercase tracking-widest text-[#282914] font-bold">
                    {step.phase}
                  </span>
                </div>
                <h4 className="font-heading-card text-lg text-[#282914] mb-2">
                  {step.title}
                </h4>
                <p className="font-body-md text-sm text-[#282914]/85 leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="pt-4 mt-6 border-t border-[#000000]/20 text-xs font-label-caption uppercase tracking-wider text-[#282914]">
                {step.outcome}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
