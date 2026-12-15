import { siteConfig } from "@/data/site-config";
import { BrandLogo } from "@/components/ui/BrandLogo";

export function Footer() {
  return (
    <footer className="w-full bg-[#0C2359] text-[#F5EFE0] overflow-hidden relative">
      {/* Halftone Cobalt & Cream Duotone Backdrop */}
      <div
        className="pointer-events-none select-none absolute inset-0 w-full h-full"
        aria-hidden="true"
      >
        <div
          className="absolute inset-0 bg-cover bg-center sm:bg-bottom bg-no-repeat"
          style={{ backgroundImage: "url('/footer-taj.jpg')" }}
        />

        {/* Upper Cobalt Sky Scrim for Crisp Navigation Legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(10,27,72,0.92) 0%, rgba(12,35,89,0.78) 20%, rgba(12,35,89,0.38) 38%, rgba(12,35,89,0) 58%)",
          }}
        />

        {/* Soft Bottom Scrim Across River Reflection for Copyright Bar */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(10,27,72,0) 74%, rgba(10,27,72,0.74) 89%, rgba(10,27,72,0.94) 100%)",
          }}
        />
      </div>

      {/* Footer Content Overlay */}
      <div className="relative z-20 w-[min(var(--page-max-width),calc(100%-48px))] max-sm:w-[calc(100%-24px)] mx-auto pt-14 sm:pt-16 px-4 sm:px-8 lg:px-12 flex flex-col justify-between min-h-[600px] sm:min-h-[700px] lg:min-h-[780px]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-10">
          {/* Brand Info & Direct Contact */}
          <div className="md:col-span-5 lg:col-span-4 flex flex-col items-start">
            <BrandLogo variant="cobalt" />

            <p className="font-body-md text-[13.5px] text-[#F5EFE0]/85 max-w-xs leading-relaxed mt-4">
              {siteConfig.footerTagline}
            </p>

            <div className="mt-6 flex flex-col gap-2.5 font-mono text-xs text-[#F5EFE0]/90">
              <a
                href={`mailto:${siteConfig.directEmail}`}
                className="inline-flex items-center gap-2.5 hover:text-[#FFFFFF] transition-colors"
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
                  className="shrink-0 text-[#F5EFE0]/75"
                  aria-hidden="true"
                >
                  <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                </svg>
                <span>{siteConfig.directEmail}</span>
              </a>
              <a
                href={siteConfig.phoneHref}
                className="inline-flex items-center gap-2.5 hover:text-[#FFFFFF] transition-colors"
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
                  className="shrink-0 text-[#F5EFE0]/75"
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
                className="inline-flex items-center gap-2.5 hover:text-[#FFFFFF] transition-colors"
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
                  className="shrink-0 text-[#F5EFE0]/75"
                  aria-hidden="true"
                >
                  <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
                  <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
                </svg>
                <span>WhatsApp: {siteConfig.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* 3 Clean Footer Link Columns */}
          <div className="md:col-span-7 lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {siteConfig.footerColumns.map((col) => (
              <div key={col.heading}>
                <h4 className="font-label-caption text-[11px] uppercase tracking-widest text-[#FFFFFF] font-semibold mb-4">
                  {col.heading}
                </h4>
                <ul className="flex flex-col gap-2.5 font-body-md text-[13.5px]">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="footer-link text-[#F5EFE0]/85 hover:text-[#FFFFFF] transition-colors"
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

        {/* Open Scenic Halftone Showcase Spacer */}
        <div
          className="h-[240px] sm:h-[360px] lg:h-[440px]"
          aria-hidden="true"
        />

        {/* Bottom Meta Row */}
        <div className="pt-5 pb-6 border-t border-[#F5EFE0]/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-label-caption text-xs text-[#F5EFE0]/90">
          <p className="tracking-wide">{siteConfig.copyright}</p>
          <p className="tracking-wide">
            {siteConfig.directEmail} · {siteConfig.phoneDisplay}
          </p>
        </div>
      </div>
    </footer>
  );
}
