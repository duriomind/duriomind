import { siteConfig } from "@/data/site-config";

export function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#F4F7FA]">
      {/* Dotted Matrix Background Image */}
      <div
        className="pointer-events-none absolute inset-0 bg-no-repeat bg-center bg-cover opacity-80 mix-blend-multiply [mask-image:radial-gradient(ellipse_90%_85%_at_50%_50%,#000000_55%,transparent_100%)]"
        style={{ backgroundImage: "url('/hero-dots.webp')" }}
        aria-hidden="true"
      />

      {/* Subtle Arctic Slate-Blue Ambient Glow + Crisp Typography Contrast */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_58%_48%_at_50%_42%,rgba(101,148,170,0.16)_0%,transparent_72%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_50%_at_50%_48%,rgba(244,247,250,0.6)_0%,transparent_100%)]"
        aria-hidden="true"
      />

      <div className="site-frame relative z-10 px-4 sm:px-8 lg:px-12 pt-20 pb-24 lg:pt-28 lg:pb-32">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
          {/* Eyebrow Pill Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#19446A]/20 bg-[#FFFFFF] shadow-xs font-label-caption text-[11px] uppercase tracking-widest text-[#071B2B] mb-7">
            <span className="w-2 h-2 rounded-full bg-[#19446A] ring-2 ring-[#6594AA]/35" />
            <span className="font-semibold">{siteConfig.eyebrow}</span>
          </div>

          {/* Centered Display Headline */}
          <h1 className="font-display-hero text-[clamp(2.25rem,5vw+0.5rem,4rem)] text-[#071B2B] tracking-[-0.035em] leading-[1.06] mb-6">
            {siteConfig.headline}
          </h1>

          {/* Centered Value Prop Description */}
          <p className="font-body-lg text-[16px] sm:text-[18px] text-[#071B2B]/75 max-w-2xl mx-auto mb-9 leading-relaxed">
            {siteConfig.description}
          </p>

          {/* Centered Action CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 px-6 h-11 rounded-lg bg-[#19446A] text-[#FFFFFF] border border-[#19446A] font-label-btn text-sm font-semibold hover:bg-[#11503F] hover:border-[#11503F] hover:text-[#FFFFFF] transition-all duration-200 shadow-sm hover:shadow-md active:scale-[0.98]"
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
              className="group inline-flex items-center justify-center gap-1.5 px-6 h-11 rounded-lg bg-[#FFFFFF] text-[#071B2B] border border-[#071B2B]/15 font-label-btn text-sm font-semibold hover:bg-[#11503F] hover:text-[#FFFFFF] hover:border-[#11503F] transition-all duration-200 shadow-xs active:scale-[0.98]"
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
