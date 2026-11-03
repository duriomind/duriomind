import { processStepsData } from "@/data/process";

export function HowWeWorkSection() {
  return (
    <section
      className="w-full px-4 sm:px-6 lg:px-8 py-16 lg:py-20 border-b border-[#000000]"
      id="process"
    >
      <div className="max-w-[1240px] mx-auto">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <span className="font-mono text-xs uppercase tracking-widest text-[#282914] block mb-2 font-bold">
            HOW WE WORK
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#282914] tracking-tight mb-3 leading-[1.15]">
            A straightforward path from idea to launch.
          </h2>
          <p className="text-base sm:text-lg text-[#282914]/85 leading-relaxed">
            A clear process keeps expectations aligned, decisions visible and
            development focused on the agreed outcome.
          </p>
        </div>

        {/* 4-Step Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {processStepsData.map((step) => (
            <div
              key={step.step}
              className="p-6 rounded-sm bg-[#FFFFFF] border border-[#000000] flex flex-col justify-between shadow-xs hover:border-[#282914] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#000000]/15 pb-3 mb-4">
                  <span className="font-mono text-xs uppercase font-bold text-[#282914]">
                    {step.step}
                  </span>
                  <span className="font-mono text-xs uppercase tracking-widest text-[#282914] font-bold">
                    {step.phase}
                  </span>
                </div>
                <h4 className="text-lg font-bold text-[#282914] mb-2 leading-snug">
                  {step.title}
                </h4>
                <p className="text-sm text-[#282914]/80 leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="pt-4 mt-6 border-t border-[#000000]/15 text-xs font-mono uppercase tracking-wider text-[#282914] font-semibold">
                {step.outcome}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

