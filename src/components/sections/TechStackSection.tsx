import { techStackPills } from "@/data/process";

export function TechStackSection() {
  return (
    <section className="w-full px-4 sm:px-6 lg:px-12 py-12 lg:py-16 border-b border-[#000000] bg-[#FFFFFF]">
      <div className="max-w-[1240px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <span className="font-label-caption text-xs uppercase tracking-widest text-[#282914] block mb-1 font-bold">
              TECHNOLOGY, CHOSEN FOR THE BRIEF
            </span>
            <p className="font-body-md text-sm text-[#282914]/85">
              Tooling selected purely for stability, speed and business longevity.
            </p>
          </div>

          {/* Tech Row Pills in 3-color palette */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            {techStackPills.map((tech) => (
              <div
                key={tech}
                className="px-4 py-2 rounded bg-[#F2F2F2] border border-[#000000] flex items-center gap-2"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#282914]" />
                <span className="font-label-btn text-xs uppercase tracking-wider font-semibold text-[#282914]">
                  {tech}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
