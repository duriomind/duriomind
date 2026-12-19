import { industriesData, type IndustrySector } from "@/data/industries";

function SectorIcon({ type }: { type: IndustrySector["icon"] }) {
  switch (type) {
    case "grid":
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="36"
          height="36"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-[#19446A]"
          aria-hidden="true"
        >
          <rect width="7" height="7" x="3" y="3" rx="1" />
          <rect width="7" height="7" x="14" y="3" rx="1" />
          <rect width="7" height="7" x="14" y="14" rx="1" />
          <rect width="7" height="7" x="3" y="14" rx="1" />
        </svg>
      );
    case "briefcase":
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="36"
          height="36"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-[#19446A]"
          aria-hidden="true"
        >
          <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
          <rect width="20" height="14" x="2" y="6" rx="2" />
        </svg>
      );
    case "wrench":
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="36"
          height="36"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-[#19446A]"
          aria-hidden="true"
        >
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z" />
        </svg>
      );
    case "store":
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="36"
          height="36"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-[#19446A]"
          aria-hidden="true"
        >
          <path d="M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5" />
          <path d="M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244" />
          <path d="M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05" />
        </svg>
      );
  }
}

export function IndustriesSection() {
  return (
    <section className="w-full bg-[#F4F7FA] scroll-mt-16" id="industries">
      <div className="site-frame px-4 sm:px-8 lg:px-12 py-16 lg:py-24">
        <div className="max-w-2xl mx-auto text-center flex flex-col items-center gap-6 mb-12 lg:mb-16">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#6594AA]/15 border border-[#19446A]/20 font-label-caption text-[11px] uppercase tracking-widest text-[#19446A] mb-3 font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-[#19446A]" />
              05 · INDUSTRIES WE SERVE
            </span>
            <h2 className="font-heading-section text-heading-section text-[#071B2B] tracking-tight mb-3">
              Real estate, hospitality, professional services and e-commerce.
            </h2>
            <p className="font-body-lg text-body-lg text-[#071B2B]/80">
              Every business has different customers, workflows and operational
              requirements. We configure AI systems around those differences.
            </p>
          </div>
          <a
            href="#contact"
            className="group inline-flex items-center justify-center gap-2 px-5 h-11 rounded-lg bg-[#FFFFFF] text-[#071B2B] border border-[#071B2B]/15 font-label-btn text-sm font-semibold hover:bg-[#11503F] hover:text-[#FFFFFF] hover:border-[#11503F] transition-all duration-200 shadow-xs shrink-0"
          >
            <span>Explore Solutions for Your Industry</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="shrink-0 transition-transform duration-180 group-hover:translate-x-1"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </a>
        </div>

        {/* 4 Industries Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {industriesData.map((sector) => (
            <a
              key={sector.sectorLabel}
              href="#contact"
              className="group p-5 rounded-2xl bg-[#FFFFFF] border border-[#071B2B]/12 flex flex-col justify-between h-full shadow-xs hover:-translate-y-1 hover:border-[#11503F] hover:shadow-md transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)]"
            >
              <div>
                <div className="relative h-32 rounded-xl overflow-hidden bg-[#F4F7FA] border border-[#071B2B]/10 mb-4">
                  <div className="w-full h-full flex items-center justify-center bg-[linear-gradient(135deg,#FFFFFF_0%,rgba(101,148,170,0.22)_100%)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]">
                    <SectorIcon type={sector.icon} />
                  </div>
                  <div className="absolute inset-0 bg-[#11503F]/0 group-hover:bg-[#11503F]/[0.08] transition-colors duration-250" />
                  <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#071B2B] border border-[#19446A] group-hover:bg-[#11503F] group-hover:border-[#11503F] transition-colors font-label-caption text-[10px] font-bold text-[#FFFFFF]">
                    {sector.sectorLabel}
                  </span>
                </div>
                <h3 className="font-heading-card text-lg font-semibold text-[#071B2B] group-hover:text-[#11503F] transition-colors mb-2 leading-snug">
                  {sector.title}
                </h3>
                <p className="font-body-md text-sm text-[#071B2B]/80 leading-relaxed">
                  {sector.description}
                </p>
              </div>
              <div className="pt-4 mt-5 border-t border-[#071B2B]/10 flex items-center justify-between gap-2">
                <span className="whitespace-nowrap font-label-caption text-[11px] uppercase tracking-wider text-[#19446A] group-hover:text-[#11503F] transition-colors font-medium">
                  {sector.footerLabel}
                </span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="shrink-0 text-[#19446A] group-hover:text-[#11503F] opacity-70 group-hover:opacity-100 transition-all duration-180 group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
