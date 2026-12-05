import { siteConfig } from "@/data/site-config";
import { BrandLogo } from "@/components/ui/BrandLogo";

export function Footer() {
  return (
    <footer className="w-full bg-[#282914] text-[#F2F2F2] overflow-hidden relative">
      {/* Illustrated Showcase Backdrop */}
      <div
        className="pointer-events-none select-none absolute inset-x-0 bottom-0 w-full aspect-[16/9] min-h-[220px] max-h-[820px]"
        aria-hidden="true"
      >
        <div
          className="absolute inset-0 bg-cover bg-bottom bg-no-repeat"
          style={{ backgroundImage: "url('/footer-bg.webp')" }}
        />

        {/* Top Dark Gradient Blending Into Header Columns */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, #282914 0%, rgba(40,41,20,0.88) 12%, rgba(40,41,20,0) 34%)",
          }}
        />

        {/* Bottom Scrim for Copyright & Contact Legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(40,41,20,0) 72%, rgba(40,41,20,0.72) 88%, rgba(40,41,20,0.94) 100%)",
          }}
        />
      </div>

      {/* Framed Content Overlay (Links Top + Showcase Breathing Band + Bottom Meta) */}
      <div className="relative z-20 site-frame site-frame-dark pt-14 sm:pt-16 px-4 sm:px-8 lg:px-12 flex flex-col justify-between min-h-[560px] sm:min-h-[680px] lg:min-h-[800px]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-8">
          {/* Brand Info & Direct Contact */}
          <div className="md:col-span-5 lg:col-span-4 flex flex-col items-start">
            <BrandLogo variant="dark" />

            <p className="font-body-md text-[13.5px] text-[#F2F2F2]/80 max-w-xs leading-relaxed mt-4">
              {siteConfig.footerTagline}
            </p>

            <div className="mt-6 flex flex-col gap-2.5 font-mono text-xs text-[#F2F2F2]/85">
              <a
                href={`mailto:${siteConfig.directEmail}`}
                className="inline-flex items-center gap-2.5 hover:text-[#F2F2F2] transition-colors"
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
                  className="shrink-0 text-[#c9c8a9]"
                  aria-hidden="true"
                >
                  <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                </svg>
                <span>{siteConfig.directEmail}</span>
              </a>
              <a
                href={siteConfig.phoneHref}
                className="inline-flex items-center gap-2.5 hover:text-[#F2F2F2] transition-colors"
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
                  className="shrink-0 text-[#c9c8a9]"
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
                className="inline-flex items-center gap-2.5 text-[#c9c8a9] hover:text-[#F2F2F2] transition-colors"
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
                  className="shrink-0"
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
                <h4 className="font-label-caption text-[11px] uppercase tracking-widest text-[#F2F2F2] font-semibold mb-4">
                  {col.heading}
                </h4>
                <ul className="flex flex-col gap-2.5 font-body-md text-[13.5px]">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="footer-link text-[#F2F2F2]/80 hover:text-[#F2F2F2] transition-colors"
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

        {/* Showcase Spacer Band */}
        <div className="h-[210px] sm:h-[340px] lg:h-[440px]" aria-hidden="true" />

        {/* Bottom Meta Row */}
        <div className="pt-5 pb-6 border-t border-[#F2F2F2]/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-label-caption text-xs text-[#F2F2F2]/75">
          <p className="tracking-wide">{siteConfig.copyright}</p>
          <p className="tracking-wide">
            {siteConfig.directEmail} · {siteConfig.phoneDisplay}
          </p>
        </div>
      </div>
    </footer>
  );
}
