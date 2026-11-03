"use client";

import * as React from "react";
import { siteConfig } from "@/data/site-config";

export function HeroSection() {
  const [activeStage, setActiveStage] = React.useState<number>(1);
  const [queryText, setQueryText] = React.useState<string>(
    '"Verify & dispatch booking synchronization."'
  );

  const stages = [
    { num: "01", name: "Intake", query: '"Ingest multi-channel webhook & extract schema."' },
    { num: "02", name: "Process", query: '"Verify & dispatch booking synchronization."' },
    { num: "03", name: "Dispatch", query: '"Trigger calendar invite + send SMS confirmation."' },
  ];

  return (
    <section className="w-full px-4 sm:px-6 lg:px-8 pt-12 pb-16 lg:py-20 border-b border-[#000000]">
      <div className="max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Column: Value Prop */}
        <div className="lg:col-span-7 flex flex-col items-start">
          {/* Active Pipeline Status Pill */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm border border-[#000000] bg-[#FFFFFF] font-mono text-xs uppercase tracking-widest text-[#282914] mb-5 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
            <span className="font-semibold">WEB · SOFTWARE · AI</span>
            <span className="text-[#000000]/40 font-normal">|</span>
            <span className="text-[11px] font-medium tracking-wider text-[#282914]/80">
              ACTIVE PIPELINE
            </span>
          </div>

          {/* Display Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-[68px] font-bold text-[#282914] tracking-tight mb-5 leading-[1.06]">
            {siteConfig.tagline}
          </h1>

          {/* Description */}
          <p className="text-base sm:text-lg text-[#282914]/90 max-w-xl mb-8 leading-relaxed font-normal">
            {siteConfig.description}
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto mb-8">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-7 h-12 rounded-sm bg-[#282914] text-[#F2F2F2] border border-[#000000] font-semibold text-[14px] hover:bg-[#000000] transition-colors shadow-sm active:scale-[0.99]"
            >
              <span>Discuss Your Project</span>
              <span className="material-symbols-outlined text-[16px]">
                arrow_forward
              </span>
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center px-7 h-12 rounded-sm bg-[#F2F2F2] text-[#282914] border border-[#000000] font-semibold text-[14px] hover:bg-[#282914] hover:text-[#F2F2F2] transition-colors active:scale-[0.99]"
            >
              Explore Services
            </a>
          </div>

          {/* Trust Ticker Badges */}
          <div className="w-full border-t border-[#000000]/20 pt-4 flex flex-wrap items-center gap-y-2 gap-x-4 font-mono text-xs uppercase tracking-wider text-[#282914]">
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[15px] text-[#282914]">
                check_circle
              </span>
              <span className="font-semibold">Fixed Scopes</span>
            </div>
            <span className="text-[#000000]/30 font-bold">·</span>
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[15px] text-[#282914]">
                terminal
              </span>
              <span className="font-semibold">Production-Grade Systems</span>
            </div>
            <span className="text-[#000000]/30 font-bold">·</span>
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[15px] text-[#282914]">
                handshake
              </span>
              <span className="font-semibold">100% Direct Engineering</span>
            </div>
          </div>
        </div>

        {/* Right Column: Studio Architecture Terminal Widget */}
        <div className="lg:col-span-5 relative w-full flex items-center justify-center">
          <div className="w-full rounded-sm border border-[#000000] bg-[#FFFFFF] p-4 sm:p-5 flex flex-col gap-3.5 shadow-md">
            {/* Window Bar */}
            <div className="flex items-center justify-between border-b border-[#000000]/20 pb-3">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full border border-[#000000] bg-[#282914]" />
                <span className="w-2.5 h-2.5 rounded-full border border-[#000000] bg-[#F2F2F2]" />
                <span className="w-2.5 h-2.5 rounded-full border border-[#000000] bg-[#F2F2F2]" />
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded-sm border border-[#000000] bg-[#F2F2F2] font-mono text-[10px] font-semibold uppercase tracking-wider text-[#282914]">
                  {siteConfig.pipelineStatus}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#282914]/70">
                  LATENCY 14ms
                </span>
              </div>
            </div>

            {/* Pipeline Stage Tracker */}
            <div className="rounded-sm border border-[#000000] bg-[#F2F2F2] p-3 flex flex-col gap-2.5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-wider font-bold text-[#282914]">
                  WORKFLOW PIPELINE
                </span>
                <span className="px-2 py-0.5 rounded-sm bg-[#282914] text-[#F2F2F2] font-mono text-[9px] font-semibold uppercase tracking-widest">
                  SYNC ACTIVE
                </span>
              </div>

              {/* Interactive 3-stage buttons */}
              <div className="grid grid-cols-3 gap-2 text-center text-xs py-1">
                {stages.map((stage, idx) => {
                  const isSelected = activeStage === idx;
                  return (
                    <button
                      key={stage.num}
                      type="button"
                      onClick={() => {
                        setActiveStage(idx);
                        setQueryText(stage.query);
                      }}
                      className={`border border-[#000000] rounded-sm p-1.5 transition-all cursor-pointer ${
                        isSelected
                          ? "bg-[#282914] text-[#F2F2F2]"
                          : "bg-[#FFFFFF] text-[#282914] hover:bg-[#282914]/5"
                      }`}
                    >
                      <span
                        className={`block text-[9px] uppercase tracking-wider font-mono ${
                          isSelected ? "text-[#F2F2F2]/70" : "text-[#282914]/70"
                        }`}
                      >
                        STAGE {stage.num}
                      </span>
                      <span className="font-bold text-[11px]">{stage.name}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between text-[10px] font-mono text-[#282914]/80 pt-1 border-t border-[#000000]/10">
                <span>Throughput Rate</span>
                <span className="font-bold text-[#282914]">99.98% SUCCESS</span>
              </div>
            </div>

            {/* Autonomous Agent Runtime Box */}
            <div className="rounded-sm border border-[#000000] bg-[#282914] text-[#F2F2F2] p-3 flex flex-col gap-2">
              <div className="flex items-center justify-between border-b border-[#F2F2F2]/20 pb-1.5">
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[14px] text-[#F2F2F2]">
                    terminal
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-widest font-semibold text-[#F2F2F2]">
                    AUTONOMOUS AGENT RUNTIME
                  </span>
                </div>
                <span className="font-mono text-[9px] px-1.5 py-0.5 rounded-sm border border-[#F2F2F2]/30 uppercase text-[#F2F2F2]">
                  AGENT // SYNC
                </span>
              </div>

              <div className="rounded-sm bg-[#FFFFFF] text-[#282914] border border-[#000000] p-2 text-xs">
                <span className="block font-mono text-[9px] uppercase font-bold tracking-wider text-[#282914]/70 mb-0.5">
                  ACTIVE QUERY:
                </span>
                <span className="font-mono text-xs leading-tight block">
                  {queryText}
                </span>
              </div>

              <div className="flex items-center gap-1.5 text-xs text-[#F2F2F2]">
                <span className="material-symbols-outlined text-[14px] text-emerald-400">
                  check_circle
                </span>
                <span className="font-mono text-[11px] text-[#F2F2F2]/90 leading-tight">
                  Output: 3 actions queued · Webhook connected
                </span>
              </div>
            </div>

            {/* Servixo Live Dispatch Micro-indicator */}
            <div className="rounded-sm border border-[#000000] bg-[#F2F2F2] p-3 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[14px] text-[#282914]">
                    view_quilt
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-wider font-bold text-[#282914]">
                    Servixo Dispatch v1.2
                  </span>
                </div>
                <span className="font-mono text-[10px] font-bold text-emerald-800 bg-emerald-100 border border-emerald-300 px-1.5 py-0.5 rounded-xs">
                  PROD LIVE
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="border border-[#000000] rounded-sm p-2 bg-[#FFFFFF] flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase text-[#282914]/70">
                    Daily Quota
                  </span>
                  <span className="font-bold text-[#282914]">14/14</span>
                </div>
                <div className="border border-[#000000] rounded-sm p-2 bg-[#282914] text-[#F2F2F2] flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase text-[#F2F2F2]/70">
                    State
                  </span>
                  <span className="font-bold text-emerald-400">OPTIMAL</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

