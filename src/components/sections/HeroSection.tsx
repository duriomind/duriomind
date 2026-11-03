"use client";

import * as React from "react";
import { siteConfig } from "@/data/site-config";
import { Icon } from "@/components/ui/icon";

export function HeroSection() {
  const [activeStage, setActiveStage] = React.useState<number>(1);

  const stages = [
    { num: "01", name: "Intake", query: '"Ingest multi-channel webhook & extract schema."' },
    { num: "02", name: "Process", query: '"Verify & dispatch booking synchronization."' },
    { num: "03", name: "Dispatch", query: '"Trigger calendar invite + send SMS confirmation."' },
  ];

  return (
    <section className="w-full px-4 sm:px-6 lg:px-12 pt-10 pb-14 lg:pt-16 lg:pb-20 border-b border-[#000000]">
      <div className="max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Column: Value Proposition */}
        <div className="lg:col-span-7 flex flex-col items-start">
          {/* Active Pipeline Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded border border-[#000000] bg-[#F2F2F2] font-label-caption text-xs uppercase tracking-widest text-[#282914] mb-5">
            <span className="w-2 h-2 rounded-full bg-[#282914]" />
            <span className="font-semibold">WEB · SOFTWARE · AI</span>
            <span className="text-[#000000]/40 font-normal">|</span>
            <span className="text-[11px] font-medium tracking-wider text-[#282914]/80">
              ACTIVE PIPELINE
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="font-display-hero text-display-hero text-[#282914] tracking-tight mb-5 leading-[1.05]">
            {siteConfig.tagline}
          </h1>

          {/* Value Prop Description */}
          <p className="font-body-lg text-body-lg text-[#282914]/90 max-w-xl mb-7 leading-relaxed">
            {siteConfig.description}
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-3.5 w-full sm:w-auto mb-8">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-7 h-12 rounded bg-[#282914] text-[#F2F2F2] border border-[#000000] font-label-btn text-label-btn hover:bg-[#000000] transition-colors shadow-xs active:scale-[0.98]"
            >
              <span>Discuss Your Project</span>
              <Icon name="arrow_forward" size={16} />
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center px-7 h-12 rounded bg-[#F2F2F2] text-[#282914] border border-[#000000] font-label-btn text-label-btn hover:bg-[#282914] hover:text-[#F2F2F2] transition-colors"
            >
              Explore Services
            </a>
          </div>

          {/* Trust Ticker Badges */}
          <div className="w-full border-t border-[#000000]/20 pt-4 flex flex-wrap items-center gap-y-2 gap-x-4 font-label-caption text-xs uppercase tracking-wider text-[#282914]">
            <div className="flex items-center gap-1.5">
              <Icon name="check_circle" size={15} className="text-[#282914]" />
              <span className="font-medium">Fixed Scopes</span>
            </div>
            <span className="text-[#000000]/30 font-bold">·</span>
            <div className="flex items-center gap-1.5">
              <Icon name="terminal" size={15} className="text-[#282914]" />
              <span className="font-medium">Production-Grade Systems</span>
            </div>
            <span className="text-[#000000]/30 font-bold">·</span>
            <div className="flex items-center gap-1.5">
              <Icon name="handshake" size={15} className="text-[#282914]" />
              <span className="font-medium">100% Direct Engineering</span>
            </div>
          </div>
        </div>

        {/* Right Column: Studio Architecture Widget */}
        <div className="lg:col-span-5 relative w-full flex items-center justify-center">
          <div className="w-full rounded border border-[#000000] bg-[#F2F2F2] p-4 sm:p-5 flex flex-col gap-3.5 shadow-sm">
            {/* Window Controls & Telemetry Latency */}
            <div className="flex items-center justify-between border-b border-[#000000]/20 pb-3">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full border border-[#000000] bg-[#282914]" />
                <span className="w-2.5 h-2.5 rounded-full border border-[#000000] bg-[#F2F2F2]" />
                <span className="w-2.5 h-2.5 rounded-full border border-[#000000] bg-[#F2F2F2]" />
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded border border-[#000000] bg-[#F2F2F2] font-label-caption text-[10px] font-semibold uppercase tracking-wider text-[#282914]">
                  {siteConfig.pipelineStatus}
                </span>
                <span className="font-label-caption text-[10px] uppercase tracking-wider text-[#282914]/70">
                  LATENCY 14ms
                </span>
              </div>
            </div>

            {/* Workflow Pipeline Card */}
            <div className="rounded border border-[#000000] bg-[#F2F2F2] p-3 flex flex-col gap-2.5">
              <div className="flex items-center justify-between">
                <span className="font-label-caption text-[11px] uppercase tracking-wider font-bold text-[#282914]">
                  WORKFLOW PIPELINE
                </span>
                <span className="px-2 py-0.5 rounded bg-[#282914] text-[#F2F2F2] font-label-caption text-[9px] font-semibold uppercase tracking-widest">
                  SYNC ACTIVE
                </span>
              </div>

              {/* 3 Interactive Pipeline Stages */}
              <div className="grid grid-cols-3 gap-2 text-center text-xs py-1">
                {stages.map((stage, idx) => {
                  const isSelected = activeStage === idx;
                  return (
                    <button
                      key={stage.num}
                      type="button"
                      onClick={() => setActiveStage(idx)}
                      className={`border border-[#000000] rounded p-1.5 transition-colors cursor-pointer ${
                        isSelected
                          ? "bg-[#282914] text-[#F2F2F2]"
                          : "bg-[#F2F2F2] text-[#282914] hover:bg-[#FFFFFF]"
                      }`}
                    >
                      <span
                        className={`block text-[9px] uppercase tracking-wider font-label-caption ${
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

              <div className="flex items-center justify-between text-[10px] font-label-caption text-[#282914]/80 pt-1 border-t border-[#000000]/10">
                <span>Throughput Rate</span>
                <span className="font-bold text-[#282914]">99.98% SUCCESS</span>
              </div>
            </div>

            {/* Autonomous Agent Runtime Box */}
            <div className="rounded border border-[#000000] bg-[#282914] text-[#F2F2F2] p-3 flex flex-col gap-2">
              <div className="flex items-center justify-between border-b border-[#F2F2F2]/20 pb-1.5">
                <div className="flex items-center gap-1.5">
                  <Icon name="terminal" size={14} className="text-[#F2F2F2]" />
                  <span className="font-label-caption text-[10px] uppercase tracking-widest font-semibold text-[#F2F2F2]">
                    AUTONOMOUS AGENT RUNTIME
                  </span>
                </div>
                <span className="font-label-caption text-[9px] px-1.5 py-0.5 rounded border border-[#F2F2F2]/30 uppercase text-[#F2F2F2]">
                  AGENT // SYNC
                </span>
              </div>

              <div className="rounded bg-[#F2F2F2] text-[#282914] border border-[#000000] p-2 text-xs">
                <span className="block font-label-caption text-[9px] uppercase font-bold tracking-wider text-[#282914]/70 mb-0.5">
                  QUERY:
                </span>
                <span className="font-body-md text-xs leading-tight block">
                  {stages[activeStage].query}
                </span>
              </div>

              <div className="flex items-center gap-1.5 text-xs text-[#F2F2F2]">
                <Icon name="check_circle" size={14} className="text-emerald-400" />
                <span className="font-label-caption text-[11px] text-[#F2F2F2]/90 leading-tight">
                  Output: 3 actions queued · Webhook connected
                </span>
              </div>
            </div>

            {/* Servixo Dispatch Console */}
            <div className="rounded border border-[#000000] bg-[#F2F2F2] p-3 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <Icon name="view_quilt" size={14} className="text-[#282914]" />
                  <span className="font-label-caption text-[11px] uppercase tracking-wider font-bold text-[#282914]">
                    Servixo Dispatch v1.2
                  </span>
                </div>
                <span className="font-label-caption text-[10px] font-bold text-[#282914]">
                  PROD LIVE
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="border border-[#000000] rounded p-2 bg-[#F2F2F2] flex items-center justify-between">
                  <span className="font-label-caption text-[10px] uppercase text-[#282914]/70">
                    Daily Quota
                  </span>
                  <span className="font-bold text-[#282914]">14/14</span>
                </div>
                <div className="border border-[#000000] rounded p-2 bg-[#282914] text-[#F2F2F2] flex items-center justify-between">
                  <span className="font-label-caption text-[10px] uppercase text-[#F2F2F2]/70">
                    State
                  </span>
                  <span className="font-bold text-[#F2F2F2]">OPTIMAL</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
