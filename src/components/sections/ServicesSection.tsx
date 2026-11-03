import { servicesData } from "@/data/services";

export function ServicesSection() {
  return (
    <section
      className="w-full px-4 sm:px-6 lg:px-8 py-16 lg:py-20 border-b border-[#000000]"
      id="services"
    >
      <div className="max-w-[1240px] mx-auto">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <span className="font-mono text-xs uppercase tracking-widest text-[#282914] block mb-2 font-bold">
            WHAT WE BUILD
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#282914] tracking-tight mb-3 leading-[1.15]">
            Digital services that move work forward.
          </h2>
          <p className="text-base sm:text-lg text-[#282914]/85 leading-relaxed">
            From the first customer touchpoint to the systems behind the scenes,
            we bring design and engineering together in one focused team.
          </p>
        </div>

        {/* 3 Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {servicesData.map((service) => (
            <div
              key={service.category}
              className="bg-[#FFFFFF] border border-[#000000] rounded-sm p-6 sm:p-8 flex flex-col justify-between h-full shadow-xs hover:shadow-md transition-shadow"
            >
              <div>
                {/* Category Icon */}
                <div className="w-10 h-10 rounded-sm border border-[#000000] flex items-center justify-center bg-[#282914] text-[#F2F2F2] mb-6 shadow-xs">
                  <span className="material-symbols-outlined text-[20px]">
                    {service.icon}
                  </span>
                </div>

                <span className="font-mono text-xs uppercase tracking-widest block text-[#282914]/70 mb-2 font-semibold">
                  {service.category}
                </span>

                <h3 className="text-xl sm:text-2xl font-bold text-[#282914] mb-3 leading-tight">
                  {service.title}
                </h3>

                <p className="text-sm sm:text-base text-[#282914]/80 mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Deliverables Checklist */}
                <div className="border-t border-[#000000]/15 pt-4 mb-6">
                  <ul className="flex flex-col gap-3 text-sm text-[#282914]">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="material-symbols-outlined text-[16px] mt-0.5 text-[#282914] shrink-0">
                          check_box
                        </span>
                        <span className="leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Card Footer Link */}
              <a
                href={service.ctaHref}
                className="inline-flex items-center gap-2 font-semibold text-sm text-[#282914] border-b border-[#282914] pb-1 self-start hover:text-[#000000] hover:border-[#000000] transition-colors"
              >
                {service.ctaLabel}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

