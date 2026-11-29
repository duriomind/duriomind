import { siteConfig } from "@/data/site-config";

export function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#F2F2F2]">
      {/* Dotted Matrix Background Image */}
      <div
        className="pointer-events-none absolute inset-0 bg-no-repeat bg-center bg-cover opacity-85 mix-blend-multiply [mask-image:radial-gradient(ellipse_90%_85%_at_50%_50%,#000000_55%,transparent_100%)]"
        style={{ backgroundImage: "url('/hero-dots.webp')" }}
        aria-hidden="true"
      />

      {/* Subtle Center Highlight for Crisp Typography Contrast */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_50%_at_50%_48%,rgba(242,242,242,0.55)_0%,transparent_100%)]"
        aria-hidden="true"
      />

      <div className="site-frame relative z-10 px-4 sm:px-8 lg:px-12 pt-20 pb-24 lg:pt-28 lg:pb-32">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
          {/* Eyebrow Pill Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#000000]/15 bg-[#FFFFFF] shadow-xs font-label-caption text-[11px] uppercase tracking-widest text-[#282914] mb-7">
            <span className="w-1.5 h-1.5 rounded-full bg-[#282914]" />
            <span className="font-semibold">{siteConfig.eyebrow}</span>
          </div>

          {/* Centered Display Headline */}
          <h1 className="font-display-hero text-[clamp(2.25rem,5vw+0.5rem,4rem)] text-[#282914] tracking-[-0.035em] leading-[1.06] mb-6">
            {siteConfig.headline}
          </h1>

          {/* Centered Value Prop Description */}
          <p className="font-body-lg text-[16px] sm:text-[18px] text-[#282914]/75 max-w-2xl mx-auto mb-9 leading-relaxed">
            {siteConfig.description}
          </p>

          {/* Centered Action CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 px-6 h-11 rounded-lg bg-[#282914] text-[#F2F2F2] border border-[#282914] font-label-btn text-sm font-semibold hover:bg-[#000000] transition-all duration-200 shadow-sm hover:shadow-md active:scale-[0.98]"
            >
              <span>Book a Discovery Call</span>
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
            <a
              href="#services"
              className="group inline-flex items-center justify-center gap-1.5 px-6 h-11 rounded-lg bg-[#FFFFFF] text-[#282914] border border-[#000000]/15 font-label-btn text-sm font-semibold hover:bg-[#c9c8a9]/35 hover:border-[#282914]/40 transition-all duration-200 shadow-xs active:scale-[0.98]"
            >
              <span>Explore Our Solutions</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="shrink-0 opacity-70 transition-transform duration-180 group-hover:translate-x-0.5"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
