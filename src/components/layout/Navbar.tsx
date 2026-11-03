"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/site-config";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  // Close mobile drawer when clicking a link
  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  // Lock body scroll when mobile menu is open
  React.useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 bg-[#F2F2F2] border-b border-[#000000] h-16">
        <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
          {/* Brand Logo & Studio Name */}
          <Link
            href="#"
            className="flex items-center gap-2.5 group focus:outline-none"
          >
            <div className="relative w-7 h-7 shrink-0">
              <Image
                src={siteConfig.logoUrl}
                alt="Duriomind Logo"
                width={28}
                height={28}
                unoptimized
                className="w-7 h-7 object-contain rounded-xs"
                priority
              />
            </div>
            <span className="font-bold text-lg tracking-tight text-[#282914]">
              {siteConfig.name}
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {siteConfig.navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="font-body-md text-[14px] font-medium text-[#282914] hover:text-[#000000] border-b border-transparent hover:border-[#282914] pb-0.5 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Action: Start Project CTA + Mobile Hamburger */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden inline-flex items-center justify-center p-2 rounded-xs text-[#282914] hover:bg-[#282914]/10 transition-colors focus:outline-none cursor-pointer"
              aria-label="Toggle Navigation Menu"
            >
              <Icon name={mobileMenuOpen ? "close" : "menu"} size={22} />
            </button>

            <a
              href="#contact"
              className="inline-flex items-center justify-center px-4 sm:px-5 h-9 sm:h-10 rounded-xs bg-[#282914] text-[#F2F2F2] border border-[#000000] font-label-btn text-[13px] sm:text-[14px] font-semibold hover:bg-[#000000] transition-colors shadow-xs active:scale-[0.98]"
            >
              Start a Project
            </a>
          </div>
        </div>
      </header>

      {/* Mobile Drawer (Responsive Slide-down sheet) */}
      <div
        className={cn(
          "fixed inset-0 top-16 z-40 bg-[#000000]/50 backdrop-blur-xs transition-opacity lg:hidden",
          mobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        )}
        onClick={() => setMobileMenuOpen(false)}
      >
        <div
          className={cn(
            "w-full bg-[#F2F2F2] border-b border-[#000000] px-5 py-6 shadow-2xl transition-transform duration-250 ease-out",
            mobileMenuOpen ? "translate-y-0" : "-translate-y-full"
          )}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex flex-col gap-4 max-w-[390px] mx-auto">
            <div className="flex items-center justify-between pb-3 border-b border-[#000000]/15">
              <span className="font-label-caption text-[10px] uppercase font-bold tracking-widest text-[#282914]">
                MENU // STUDIO NAVIGATION
              </span>
              <span className="font-label-caption text-[10px] text-emerald-800 bg-emerald-100 border border-emerald-300 px-2 py-0.5 rounded-xs font-bold">
                ACTIVE PIPELINE
              </span>
            </div>

            <nav className="flex flex-col gap-1 py-1">
              {siteConfig.navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={handleNavClick}
                  className="flex items-center justify-between py-2.5 px-2 text-base font-semibold text-[#282914] border-b border-[#000000]/10 hover:bg-[#FFFFFF] rounded-xs transition-colors"
                >
                  <span>{item.label}</span>
                  <Icon name="arrow_forward" size={16} className="text-[#282914]/70" />
                </a>
              ))}
            </nav>

            <div className="pt-2 flex flex-col gap-2.5">
              <a
                href="#contact"
                onClick={handleNavClick}
                className="w-full h-12 flex items-center justify-center rounded-xs bg-[#282914] text-[#F2F2F2] border border-[#000000] font-semibold text-sm hover:bg-[#000000] shadow-sm"
              >
                Discuss Your Project
              </a>
              <p className="text-center font-label-caption text-[11px] text-[#282914]/75">
                Direct engineer response in &lt;24 hours.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
