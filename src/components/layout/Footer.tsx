import { siteConfig } from "@/data/site-config";
import { BrandLogo } from "@/components/ui/BrandLogo";

export function Footer() {
  return (
    <footer className="w-full bg-[#0B3260] text-[#F5EFE0] overflow-hidden relative">
      {/* Antarctic Atmospheric Sky & Coastal Landscape Backdrop */}
      <div
        className="pointer-events-none select-none absolute inset-0 w-full h-full"
        aria-hidden="true"
      >
        <div
          className="absolute inset-0 bg-cover bg-bottom bg-no-repeat"
          style={{ backgroundImage: "url('/footer-antarctic.jpg')" }}
        />

        {/* Subtle Top Legibility Scrim Letting Painted Clouds Show Through */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(10,42,84,0.68) 0%, rgba(10,42,84,0.34) 22%, rgba(10,42,84,0) 46%)",
          }}
        />

        {/* Soft Bottom Scrim Across Foreground Snow & Ocean for Copyright Legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(9,32,64,0) 78%, rgba(9,32,64,0.68) 92%, rgba(9,32,64,0.92) 100%)",
          }}
        />
      </div>

      {/* Footer Content Overlay (Matched to Navbar Inner Rails & Padding) */}
      <div className="relative z-20 w-[min(var(--page-max-width),calc(100%-48px))] max-sm:w-[calc(100%-24px)] mx-auto border-x border-transparent pt-12 sm:pt-14 px-4 sm:px-8 lg:px-10 flex flex-col justify-between min-h-[520px] sm:min-h-[560px] lg:min-h-[620px]">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-10 lg:gap-12 pb-6">
          {/* Left Column: Brand Info & Direct Contact */}
          <div className="max-w-xs flex flex-col items-start">
            <BrandLogo variant="dark" />

            <p className="font-body-md text-[13.5px] text-[#F5EFE0]/90 leading-relaxed mt-3.5">
              {siteConfig.footerTagline}
            </p>

            <div className="mt-5 flex flex-col gap-1.5 font-mono text-xs text-[#F5EFE0]/90">
              <a
                href={`mailto:${siteConfig.directEmail}`}
                className="group inline-flex items-center gap-2.5 px-2 py-1 -mx-2 rounded-md hover:bg-[#11503F] hover:text-[#FFFFFF] transition-colors w-fit"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="shrink-0 text-[#6594AA] group-hover:text-[#FFFFFF] transition-colors"
                  aria-hidden="true"
                >
                  <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                </svg>
                <span>{siteConfig.directEmail}</span>
              </a>
              <a
                href={siteConfig.phoneHref}
                className="group inline-flex items-center gap-2.5 px-2 py-1 -mx-2 rounded-md hover:bg-[#11503F] hover:text-[#FFFFFF] transition-colors w-fit"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="shrink-0 text-[#6594AA] group-hover:text-[#FFFFFF] transition-colors"
                  aria-hidden="true"
                >
                  <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
                </svg>
                <span>{siteConfig.phoneDisplay}</span>
              </a>
              <a
                href={siteConfig.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 px-2 py-1 -mx-2 rounded-md hover:bg-[#11503F] hover:text-[#FFFFFF] transition-colors w-fit"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="shrink-0 text-[#6594AA] group-hover:text-[#FFFFFF] transition-colors"
                  aria-hidden="true"
                >
                  <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
                  <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
                </svg>
                <span>WhatsApp: {siteConfig.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Right Columns: Aligned Flush With Top Navbar Right Edge */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-10 sm:gap-14 lg:gap-16 md:shrink-0">
            {siteConfig.footerColumns.map((col) => (
              <div key={col.heading}>
                <h4 className="inline-flex items-center gap-2 font-label-caption text-[11px] uppercase tracking-widest text-[#FFFFFF] font-semibold mb-3.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#6594AA]" aria-hidden="true" />
                  <span>{col.heading}</span>
                </h4>
                <ul className="flex flex-col gap-1.5 font-body-md text-[13.5px]">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="inline-block px-2 py-0.5 -mx-2 rounded-md text-[#E8F0FF]/90 hover:bg-[#11503F] hover:text-[#FFFFFF] transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Balanced Scenic Horizon Spacer */}
        <div
          className="h-[140px] sm:h-[190px] lg:h-[230px]"
          aria-hidden="true"
        />

        {/* Bottom Meta Row */}
        <div className="pt-4 pb-5 border-t border-[#F5EFE0]/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-label-caption text-xs text-[#F5EFE0]/95">
          <p className="tracking-wide">{siteConfig.copyright}</p>
          <p className="tracking-wide">
            {siteConfig.directEmail} · {siteConfig.phoneDisplay}
          </p>
        </div>
      </div>
    </footer>
  );
}
