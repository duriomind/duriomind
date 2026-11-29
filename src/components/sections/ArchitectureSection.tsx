"use client";

import * as React from "react";

export function ArchitectureSection() {
  const diagramRef = React.useRef<HTMLDivElement>(null);
  const [settled, setSettled] = React.useState(false);

  React.useEffect(() => {
    const el = diagramRef.current;
    if (!el) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced || !("IntersectionObserver" in window)) {
      const frame = requestAnimationFrame(() => setSettled(true));
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setSettled(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="w-full bg-[#FFFFFF] scroll-mt-16"
      id="architecture"
      aria-labelledby="lifecycle-heading"
    >
      <div className="site-frame px-4 sm:px-8 lg:px-12 py-16 lg:py-24">
        {/* Centered Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-12 lg:mb-16">
          <span className="font-label-caption text-xs uppercase tracking-widest text-[#282914] block mb-2 font-bold">
            OUR ENGINEERING APPROACH
          </span>
          <h2
            id="lifecycle-heading"
            className="font-heading-section text-heading-section text-[#282914] tracking-tight mb-3"
          >
            How we build an AI system around your business.
          </h2>
          <p className="font-body-lg text-body-lg text-[#282914]/80">
            Five clear steps—from understanding how you work today to running a
            reliable AI system for your team.
          </p>
        </div>

        {/* Clean 12-Column Editorial Grid */}
        <div
          ref={diagramRef}
          id="lifecycle-diagram"
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch ${
            settled ? "lc-stage-2 lc-stage-3 lc-settled" : ""
          }`}
        >
          {/* STAGE 01: BusinessUnderstandingStage */}
          <div
            data-component="BusinessUnderstandingStage"
            className="md:col-span-1 lg:col-span-6 rounded-2xl border border-[#000000]/12 bg-[#F2F2F2]/70 p-6 sm:p-8 flex flex-col justify-between hover:border-[#282914]/40 transition-colors"
          >
            <div>
              <span
                data-component="ProcessIndicator"
                className="font-label-caption text-[11px] uppercase tracking-wider font-bold px-2.5 py-1 rounded-md bg-[#FFFFFF] border border-[#000000]/10 text-[#282914] inline-block mb-4"
              >
                01 · Understand
              </span>
              <h3 className="font-heading-card text-xl font-bold text-[#282914] tracking-tight mb-2">
                Learn how your business works
              </h3>
              <p className="text-sm text-[#282914]/80 leading-relaxed mb-6">
                We review your services, common customer questions and existing
                tools so the AI matches how you already operate.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 pt-4 border-t border-[#000000]/10">
              <span className="px-3 py-1.5 rounded-lg bg-[#FFFFFF] border border-[#000000]/10 text-xs font-medium text-[#282914]">
                Services &amp; rules
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-[#FFFFFF] border border-[#000000]/10 text-xs font-medium text-[#282914]">
                Customer questions
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-[#FFFFFF] border border-[#000000]/10 text-xs font-medium text-[#282914]">
                Your current software
              </span>
            </div>
          </div>

          {/* STAGE 02: DiscoveryDesignStage */}
          <div
            data-component="DiscoveryDesignStage"
            className="lc-s2-card md:col-span-1 lg:col-span-6 rounded-2xl border border-[#000000]/12 bg-[#F2F2F2]/70 p-6 sm:p-8 flex flex-col justify-between hover:border-[#282914]/40 transition-colors"
          >
            <div>
              <span
                data-component="ProcessIndicator"
                className="font-label-caption text-[11px] uppercase tracking-wider font-bold px-2.5 py-1 rounded-md bg-[#FFFFFF] border border-[#000000]/10 text-[#282914] inline-block mb-4"
              >
                02 · Design
              </span>
              <h3 className="font-heading-card text-xl font-bold text-[#282914] tracking-tight mb-2">
                Plan what the AI should handle
              </h3>
              <p className="text-sm text-[#282914]/80 leading-relaxed mb-6">
                We decide which enquiries the AI answers, which actions it
                automates, and when it should hand over to your team.
              </p>
            </div>

            {/* Clean Routing Blueprint (pathLength="100" prevents truncation) */}
            <div className="rounded-xl border border-[#000000]/10 bg-[#FFFFFF] p-4">
              <svg
                viewBox="0 0 320 44"
                className="w-full h-11 overflow-visible"
                aria-hidden="true"
              >
                <path
                  d="M 10 22 L 130 22 L 175 10 L 308 10"
                  pathLength={100}
                  fill="none"
                  stroke="#282914"
                  strokeWidth="1.6"
                  strokeOpacity="0.75"
                  className="lc-blueprint-solid"
                />
                <path
                  d="M 130 22 L 175 34 L 308 34"
                  fill="none"
                  stroke="#282914"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                  strokeOpacity="0.55"
                  className="lc-blueprint-dashed"
                />
                <circle cx="10" cy="22" r="3.5" fill="#282914" />
                <circle
                  cx="130"
                  cy="22"
                  r="4"
                  fill="#c9c8a9"
                  stroke="#282914"
                  strokeWidth="1.5"
                />
                <circle cx="308" cy="10" r="3.5" fill="#282914" />
                <circle
                  cx="308"
                  cy="34"
                  r="3.5"
                  fill="#FFFFFF"
                  stroke="#282914"
                  strokeWidth="1.5"
                />
              </svg>
              <div className="flex items-center justify-between text-[11px] font-medium text-[#282914]/80 mt-1">
                <span>Routine request → AI completes</span>
                <span>Complex → Team takes over</span>
              </div>
            </div>
          </div>

          {/* STAGE 03: CustomEngineeringStage (FOCAL CENTERPIECE) */}
          <div
            data-component="CustomEngineeringStage"
            className="lc-s3-focus md:col-span-2 lg:col-span-12 rounded-2xl border-2 border-[#282914] bg-[#FFFFFF] p-6 sm:p-8 lg:p-10 shadow-sm"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5">
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <span
                    data-component="ProcessIndicator"
                    className="font-label-caption text-[11px] uppercase tracking-wider font-bold px-3 py-1 rounded-md bg-[#282914] text-[#F2F2F2]"
                  >
                    03 · Custom Build
                  </span>
                  <span className="font-label-caption text-[10px] uppercase tracking-wider font-bold px-2.5 py-1 rounded-md bg-[#c9c8a9]/45 text-[#282914]">
                    Built For You
                  </span>
                </div>

                <h3 className="font-heading-section text-2xl sm:text-[28px] font-bold text-[#282914] tracking-tight leading-tight mb-3">
                  Build your dedicated AI agent.
                </h3>
                <p className="text-sm sm:text-base text-[#282914]/80 leading-relaxed">
                  Instead of a one-size-fits-all template, we build your AI
                  around your actual knowledge, tone, tools and team approval
                  rules.
                </p>
              </div>

              <div
                className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5"
                data-component="EngineeringConnector"
              >
                <div className="rounded-xl border border-[#000000]/10 bg-[#F2F2F2]/70 p-4">
                  <div className="text-sm font-bold text-[#282914] mb-1">
                    Your Knowledge
                  </div>
                  <p className="text-xs text-[#282914]/75">
                    Trained on your approved services, pricing and policies.
                  </p>
                </div>
                <div className="rounded-xl border border-[#000000]/10 bg-[#F2F2F2]/70 p-4">
                  <div className="text-sm font-bold text-[#282914] mb-1">
                    Clear Replies
                  </div>
                  <p className="text-xs text-[#282914]/75">
                    Matches your brand tone with accurate, helpful answers.
                  </p>
                </div>
                <div className="rounded-xl border border-[#000000]/10 bg-[#F2F2F2]/70 p-4">
                  <div className="text-sm font-bold text-[#282914] mb-1">
                    Approved Actions
                  </div>
                  <p className="text-xs text-[#282914]/75">
                    Books appointments, qualifies leads and updates records.
                  </p>
                </div>
                <div className="rounded-xl border border-[#000000]/10 bg-[#F2F2F2]/70 p-4">
                  <div className="text-sm font-bold text-[#282914] mb-1">
                    Team Safeguards
                  </div>
                  <p className="text-xs text-[#282914]/75">
                    Clear limits on what AI does vs. when staff step in.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* STAGE 04: IntegrationTestingStage */}
          <div
            data-component="IntegrationTestingStage"
            className="md:col-span-1 lg:col-span-6 rounded-2xl border border-[#000000]/12 bg-[#F2F2F2]/70 p-6 sm:p-8 flex flex-col justify-between hover:border-[#282914]/40 transition-colors"
          >
            <div>
              <span
                data-component="ProcessIndicator"
                className="font-label-caption text-[11px] uppercase tracking-wider font-bold px-2.5 py-1 rounded-md bg-[#FFFFFF] border border-[#000000]/10 text-[#282914] inline-block mb-4"
              >
                04 · Connect &amp; Test
              </span>
              <h3 className="font-heading-card text-xl font-bold text-[#282914] tracking-tight mb-2">
                Connect your tools and test everything
              </h3>
              <p className="text-sm text-[#282914]/80 leading-relaxed mb-6">
                We connect only the software you use—such as your CRM, calendar
                or WhatsApp—and test real conversations before launch.
              </p>
            </div>

            <div className="space-y-2 pt-4 border-t border-[#000000]/10">
              <div className="flex items-center gap-2.5 text-xs font-medium text-[#282914]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#282914"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="shrink-0"
                  aria-hidden="true"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                <span>Real customer scenarios &amp; edge cases tested</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs font-medium text-[#282914]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#282914"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="shrink-0"
                  aria-hidden="true"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                <span>Human handoff verified before going live</span>
              </div>
            </div>
          </div>

          {/* STAGE 05: DeploymentManagementStage */}
          <div
            data-component="DeploymentManagementStage"
            className="md:col-span-1 lg:col-span-6 rounded-2xl border border-[#000000]/12 bg-[#F2F2F2]/70 p-6 sm:p-8 flex flex-col justify-between hover:border-[#282914]/40 transition-colors"
          >
            <div>
              <span
                data-component="ProcessIndicator"
                className="font-label-caption text-[11px] uppercase tracking-wider font-bold px-2.5 py-1 rounded-md bg-[#FFFFFF] border border-[#000000]/10 text-[#282914] inline-block mb-4"
              >
                05 · Launch &amp; Care
              </span>
              <h3 className="font-heading-card text-xl font-bold text-[#282914] tracking-tight mb-2">
                Go live safely and keep improving
              </h3>
              <p className="text-sm text-[#282914]/80 leading-relaxed mb-6">
                We launch smoothly, monitor day-to-day performance and make
                agreed updates as your business grows.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-[#000000]/10">
              <span className="px-3 py-1.5 rounded-lg bg-[#282914] text-[#F2F2F2] text-xs font-medium">
                Monitored daily
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-[#FFFFFF] border border-[#000000]/10 text-xs font-medium text-[#282914]">
                Integrations maintained
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-[#c9c8a9]/35 text-xs font-medium text-[#282914]">
                Improved over time
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
