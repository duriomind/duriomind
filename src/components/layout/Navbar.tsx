"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/data/site-config";
import { BrandLogo } from "@/components/ui/BrandLogo";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [scrollProgress, setScrollProgress] = React.useState(0);
  const [activeHref, setActiveHref] = React.useState("/#demo");

  React.useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;
      setScrollProgress(progress);
      setScrolled(scrollTop > 24);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    if (!isHome) {
      return;
    }

    const sectionIds = [
      "#demo",
      "#services",
      "#industries",
      "#architecture",
      "#integrations",
      "#pricing",
      "#faq",
      "#contact",
    ];
    const observedSections = sectionIds
      .map((id) => document.querySelector(id))
      .filter((el): el is Element => Boolean(el));

    if (observedSections.length === 0 || !("IntersectionObserver" in window)) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            if (id === "faq" || id === "contact") {
              setActiveHref("");
            } else {
              setActiveHref(`/#${id}`);
            }
          }
        });
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0 }
    );

    observedSections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [isHome]);

  React.useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <>
      {/* Global Scroll Progress Bar */}
      <div
        id="scroll-progress-bar"
        className="fixed left-0 top-0 z-[100] h-[3px] w-full origin-left bg-[#19446A] pointer-events-none"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />

      {/* Sticky Header */}
      <header
        id="main-navbar"
        className={`fixed top-0 left-0 w-full z-50 border-b transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled
            ? "h-[68px] border-[#071B2B]/12 bg-[#FFFFFF]/95 backdrop-blur-md shadow-xs"
            : "h-[80px] border-transparent bg-[#F4F7FA]/85 backdrop-blur-xs"
        }`}
      >
        <div className="site-frame px-4 sm:px-8 lg:px-10 h-full flex items-center justify-between gap-4">
          <BrandLogo variant="primary" />

          {/* Desktop Segmented Pill Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-0.5 xl:gap-1 p-1.5 rounded-full bg-[#071B2B]/[0.05] border border-[#071B2B]/[0.08]"
          >
            {siteConfig.navItems.map((item) => {
              const isActive = isHome && activeHref === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setActiveHref(item.href)}
                  className={`nav-pill-link whitespace-nowrap px-3 xl:px-4 py-1.5 rounded-full text-[13px] xl:text-[13.5px] font-medium transition-colors duration-180 ${
                    isActive
                      ? "bg-[#071B2B] text-[#FFFFFF] shadow-xs hover:bg-[#11503F]"
                      : "nav-underline text-[#071B2B]/75 hover:text-[#11503F] hover:bg-[#11503F]/10"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Action: Pill CTA + Mobile Hamburger */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              id="mobile-menu-toggle"
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full text-[#071B2B] hover:bg-[#11503F]/12 hover:text-[#11503F] transition-colors focus:outline-none cursor-pointer"
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="shrink-0"
                  aria-hidden="true"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="shrink-0"
                  aria-hidden="true"
                >
                  <path d="M4 5h16" />
                  <path d="M4 12h16" />
                  <path d="M4 19h16" />
                </svg>
              )}
            </button>

            <Link
              href="/#contact"
              className="group whitespace-nowrap shrink-0 inline-flex items-center justify-center gap-1.5 px-4 xl:px-5 h-11 rounded-full bg-[#19446A] text-[#FFFFFF] border border-[#19446A] font-semibold text-[13px] xl:text-[13.5px] hover:bg-[#11503F] hover:border-[#11503F] hover:text-[#FFFFFF] transition-all duration-200 shadow-xs active:scale-[0.98]"
            >
              <span className="hidden sm:inline">Book a Discovery Call</span>
              <span className="sm:hidden">Let&apos;s Talk</span>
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
                className="hidden sm:inline shrink-0 transition-transform duration-180 group-hover:translate-x-1"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        id="mobile-drawer-overlay"
        style={{ top: scrolled ? "68px" : "80px" }}
        onClick={() => setMobileMenuOpen(false)}
        aria-hidden={!mobileMenuOpen}
        className={`fixed inset-0 z-40 bg-[#071B2B]/50 backdrop-blur-xs transition-opacity lg:hidden ${
          mobileMenuOpen
            ? "opacity-100 pointer-events-auto visible"
            : "opacity-0 pointer-events-none invisible"
        }`}
      >
        <div
          id="mobile-drawer-panel"
          onClick={(e) => e.stopPropagation()}
          className={`w-full bg-[#F4F7FA] px-5 py-6 shadow-2xl transition-transform duration-250 ease-out rounded-b-2xl ${
            mobileMenuOpen ? "translate-y-0" : "-translate-y-full"
          }`}
        >
          <div className="flex flex-col gap-4 max-w-[390px] mx-auto">
            <div className="flex items-center justify-between pb-3 border-b border-[#071B2B]/10">
              <span className="font-label-caption text-[10px] uppercase font-bold tracking-widest text-[#071B2B]">
                MENU // DURIOMIND
              </span>
              <span className="font-label-caption text-[10px] text-[#071B2B] bg-[#6594AA]/20 border border-[#19446A]/25 px-2.5 py-0.5 rounded-full font-bold">
                CUSTOM AI SYSTEMS
              </span>
            </div>

            <nav className="flex flex-col gap-1.5 py-1">
              {siteConfig.navItems.map((item, idx) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`group flex items-center justify-between py-2.5 px-3.5 text-sm font-medium text-[#071B2B] rounded-full transition-colors ${
                    isHome && idx === 0
                      ? "bg-[#FFFFFF] border border-[#19446A]/45 shadow-xs hover:bg-[#11503F] hover:text-[#FFFFFF] hover:border-[#11503F]"
                      : "hover:bg-[#11503F] hover:text-[#FFFFFF]"
                  }`}
                >
                  <span>{item.label}</span>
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
                    className="shrink-0 text-[#19446A] group-hover:text-[#FFFFFF] transition-colors"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </Link>
              ))}
            </nav>

            <div className="pt-2 flex flex-col gap-2.5">
              <Link
                href="/#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full h-11 flex items-center justify-center rounded-full bg-[#19446A] text-[#FFFFFF] border border-[#19446A] font-semibold text-sm hover:bg-[#11503F] hover:border-[#11503F] hover:text-[#FFFFFF] shadow-sm transition-colors"
              >
                Book a Discovery Call
              </Link>
              <a
                href={siteConfig.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full h-11 flex items-center justify-center rounded-full bg-[#FFFFFF] text-[#071B2B] border border-[#071B2B]/15 font-semibold text-sm hover:bg-[#11503F] hover:text-[#FFFFFF] hover:border-[#11503F] transition-colors"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
