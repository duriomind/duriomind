import { clientStagesData } from "@/data/process";

export function ClientExperienceSection() {
  return (
    <section
      className="w-full px-4 sm:px-6 lg:px-8 py-16 lg:py-20 border-b border-[#000000]"
      id="experience"
    >
      <div className="max-w-[1240px] mx-auto">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <span className="font-mono text-xs uppercase tracking-widest text-[#282914] block mb-2 font-bold">
            THE CLIENT EXPERIENCE
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#282914] tracking-tight mb-3 leading-[1.15]">
            Clear expectations. Visible progress. A proper handover.
          </h2>
          <p className="text-base sm:text-lg text-[#282914]/85 leading-relaxed">
            A good project is not only about the final interface. It is also about
            knowing what is included, what happens next and how the work will be delivered.
          </p>
        </div>

        {/* 3 Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {clientStagesData.map((stage) => (
            <div
              key={stage.stage}
              className="p-6 sm:p-8 rounded-sm bg-[#FFFFFF] border border-[#000000] flex flex-col justify-between shadow-xs hover:border-[#282914] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#000000]/15 pb-3 mb-4">
                  <span className="font-mono text-xs uppercase font-bold text-[#282914]">
                    {stage.stage}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#282914]/70">
                    {stage.timing}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#282914] mb-3 leading-snug">
                  {stage.title}
                </h3>
                <p className="text-sm sm:text-base text-[#282914]/80 leading-relaxed">
                  {stage.description}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-[#000000]/15 text-xs text-[#282914] font-mono font-medium">
                {stage.guarantee}
              </div>
            </div>
          ))}
        </div>

        {/* Authentic Client Feedback & Integrity Policy */}
        <div className="pt-10 border-t border-[#000000]/20">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-4">
            <div>
              <h3 className="text-xl font-bold text-[#282914] uppercase tracking-wide">
                What clients say
              </h3>
              <p className="text-sm text-[#282914]/80 mt-0.5">
                Direct accounts from teams we collaborate with.
              </p>
            </div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#282914] border border-[#000000] bg-[#FFFFFF] px-3 py-1 rounded-sm self-start">
              Integrity Policy
            </span>
          </div>

          {/* Authentic Note Frame */}
          <div className="p-6 sm:p-8 rounded-sm border border-[#000000] bg-[#FFFFFF] flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xs">
            <div className="max-w-xl">
              <span className="material-symbols-outlined text-[#282914] text-3xl mb-2">
                format_quote
              </span>
              <p className="text-lg italic text-[#282914] mb-2 font-medium">
                &ldquo;Client feedback will be shared here with permission.&rdquo;
              </p>
              <p className="font-mono text-xs uppercase tracking-wider text-[#282914]/70">
                We do not publish placeholder endorsements or synthetic star metrics.
              </p>
            </div>

            <div className="border-t md:border-t-0 md:border-l border-[#000000]/20 pt-4 md:pt-0 md:pl-8 flex flex-col gap-1.5 min-w-[220px]">
              <div className="font-mono text-xs uppercase tracking-wider text-[#282914]/60">
                Verified Entry Slot
              </div>
              <div className="text-sm font-bold text-[#282914]">[ Client Name ]</div>
              <div className="text-xs text-[#282914]/80">
                [ Organization / Industry ]
              </div>
              <div className="font-mono text-[11px] uppercase tracking-wide text-[#282914] border border-[#000000]/30 bg-[#F2F2F2] px-2 py-0.5 rounded-xs self-start mt-1">
                [ Project Scope ]
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

