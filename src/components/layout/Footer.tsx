import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/site-config";

export function Footer() {
  return (
    <footer className="w-full bg-[#282914] text-[#F2F2F2] border-t border-[#000000] pt-16 pb-12">
      <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 pb-16">
          {/* Brand Info & Mission */}
          <div className="lg:col-span-5 flex flex-col items-start gap-4 pr-0 lg:pr-12">
            <div className="flex items-center gap-3">
              <Image
                src={siteConfig.footerLogoUrl}
                alt="Duriomind Logo"
                width={36}
                height={36}
                unoptimized
                className="h-9 w-9 object-contain invert brightness-200"
              />
              <span className="font-display-hero text-[22px] font-bold tracking-tight text-[#F2F2F2]">
                {siteConfig.name}
              </span>
              <span className="px-2 py-0.5 rounded border border-[#F2F2F2]/30 font-label-caption text-[10px] text-[#F2F2F2] uppercase tracking-widest font-semibold ml-1">
                STUDIO
              </span>
            </div>

            <p className="font-body-md text-sm text-[#F2F2F2]/80 max-w-md leading-relaxed mt-1">
              Websites, custom software and AI-powered agents—planned clearly and built around your business.
            </p>

            <div className="inline-flex items-center gap-2 pt-2">
              <span className="w-2 h-2 rounded-full bg-[#c9c8a9]" />
              <span className="font-label-caption text-xs uppercase tracking-wider text-[#c9c8a9] font-medium">
                Built with clarity.
              </span>
            </div>
          </div>

          {/* 4 Footer Columns */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-8 border-t border-[#F2F2F2]/10 pt-8 lg:border-t-0 lg:pt-0">
            {/* Practice */}
            <div>
              <h4 className="font-label-caption text-xs uppercase tracking-widest text-[#F2F2F2] font-semibold mb-4 border-b border-[#F2F2F2]/20 pb-2">
                Practice
              </h4>
              <ul className="flex flex-col gap-2.5 font-body-md text-sm">
                {siteConfig.footerLinks.practice.map((item) => (
                  <li key={item.label} className="border-b border-[#F2F2F2]/10 pb-2">
                    <Link
                      href={item.href}
                      className="text-[#F2F2F2]/70 hover:text-[#F2F2F2] transition-colors block"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Agency */}
            <div>
              <h4 className="font-label-caption text-xs uppercase tracking-widest text-[#F2F2F2] font-semibold mb-4 border-b border-[#F2F2F2]/20 pb-2">
                Agency
              </h4>
              <ul className="flex flex-col gap-2.5 font-body-md text-sm">
                {siteConfig.footerLinks.agency.map((item) => (
                  <li key={item.label} className="border-b border-[#F2F2F2]/10 pb-2">
                    <Link
                      href={item.href}
                      className="text-[#F2F2F2]/70 hover:text-[#F2F2F2] transition-colors block"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Engagement */}
            <div>
              <h4 className="font-label-caption text-xs uppercase tracking-widest text-[#F2F2F2] font-semibold mb-4 border-b border-[#F2F2F2]/20 pb-2">
                Engagement
              </h4>
              <ul className="flex flex-col gap-2.5 font-body-md text-sm">
                {siteConfig.footerLinks.engagement.map((item) => (
                  <li key={item.label} className="border-b border-[#F2F2F2]/10 pb-2">
                    <Link
                      href={item.href}
                      className="text-[#F2F2F2]/70 hover:text-[#F2F2F2] transition-colors block"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Systems */}
            <div>
              <h4 className="font-label-caption text-xs uppercase tracking-widest text-[#F2F2F2] font-semibold mb-4 border-b border-[#F2F2F2]/20 pb-2">
                System / Specs
              </h4>
              <ul className="flex flex-col gap-2.5 font-body-md text-sm">
                <li className="border-b border-[#F2F2F2]/10 pb-2 flex flex-col gap-1">
                  <span className="text-[11px] font-label-caption uppercase tracking-wider text-[#F2F2F2]/50">
                    Operational Status
                  </span>
                  <span className="flex items-center gap-1.5 text-xs text-[#c9c8a9] font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#c9c8a9]" />
                    {siteConfig.slaLatency}
                  </span>
                </li>
                {siteConfig.footerLinks.systemSpecs.map((item) => (
                  <li key={item.label} className="border-b border-[#F2F2F2]/10 pb-2">
                    <Link
                      href={item.href}
                      className="text-[#F2F2F2]/70 hover:text-[#F2F2F2] transition-colors block"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#F2F2F2]/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-label-caption text-xs">
          <p className="text-[#F2F2F2]/70 tracking-wide">{siteConfig.copyright}</p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#c9c8a9]" />
            <p className="uppercase tracking-widest text-[#F2F2F2]/60 font-medium">
              {siteConfig.motto}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
