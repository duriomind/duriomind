import { servicesData } from "@/data/services";
import { Icon } from "@/components/ui/icon";

export function ServicesSection() {
  return (
    <section
      className="w-full px-4 sm:px-6 lg:px-12 py-16 lg:py-24 border-b border-[#000000] scroll-mt-16"
      id="services"
    >
      <div className="max-w-[1240px] mx-auto">
        {/* Section Header */}
        <div className="max-w-2xl mb-12 lg:mb-16">
          <span className="font-label-caption text-xs uppercase tracking-widest text-[#282914] block mb-2 font-bold">
            WHAT WE BUILD
          </span>
          <h2 className="font-heading-section text-heading-section text-[#282914] tracking-tight mb-3">
            Digital services that move work forward.
          </h2>
          <p className="font-body-lg text-body-lg text-[#282914]/90">
            From the first customer touchpoint to the systems behind the scenes,
            we bring design and engineering together in one focused team.
          </p>
        </div>

        {/* 3 Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {servicesData.map((service) => (
            <div
              key={service.category}
              className="bg-[#FFFFFF] border border-[#000000] rounded p-7 sm:p-8 flex flex-col justify-between h-full shadow-xs hover:shadow-sm transition-shadow"
            >
              <div>
                {/* Category Icon */}
                <div className="w-10 h-10 rounded border border-[#000000] flex items-center justify-center bg-[#282914] text-[#F2F2F2] mb-6">
                  <Icon name={service.icon} size={20} className="text-[#F2F2F2]" />
                </div>

                <span className="font-label-caption text-xs uppercase tracking-widest block text-[#282914]/70 mb-2">
                  {service.category}
                </span>

                <h3 className="font-heading-card text-heading-card text-[#282914] mb-3">
                  {service.title}
                </h3>

                <p className="font-body-md text-body-md text-[#282914] mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Deliverables Checklist */}
                <div className="border-t border-[#000000]/20 pt-4 mb-6">
                  <ul className="flex flex-col gap-3 font-body-md text-sm text-[#282914]">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Icon
                          name="check_box"
                          size={16}
                          className="mt-0.5 text-[#282914] shrink-0"
                        />
                        <span className="leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Card Footer Link */}
              <a
                href={service.ctaHref}
                className="inline-flex items-center gap-2 font-label-btn text-label-btn text-[#282914] border-b border-[#282914] pb-1 self-start hover:text-[#000000] hover:border-[#000000] transition-colors"
              >
                <span>{service.ctaLabel}</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
