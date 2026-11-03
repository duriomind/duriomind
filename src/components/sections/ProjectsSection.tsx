"use client";

import * as React from "react";
import Image from "next/image";
import { projectsData } from "@/data/projects";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

export function ProjectsSection() {
  return (
    <section
      className="w-full px-4 sm:px-6 lg:px-12 py-16 lg:py-24 border-b border-[#000000] scroll-mt-16"
      id="projects"
    >
      <div className="max-w-[1240px] mx-auto">
        {/* Section Header */}
        <div className="max-w-2xl mb-12 lg:mb-16">
          <span className="font-label-caption text-xs uppercase tracking-widest text-[#282914] block mb-2 font-bold">
            SELECTED WORK &amp; PRODUCT BUILDS
          </span>
          <h2 className="font-heading-section text-heading-section text-[#282914] tracking-tight mb-3">
            Real workflows. Useful digital products.
          </h2>
          <p className="font-body-lg text-body-lg text-[#282914]/90">
            A mix of client work, product builds and live demo concepts. Each
            project is clearly labelled so visitors understand its current status.
          </p>
        </div>

        {/* 2-Column Grid of 4 Projects */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {projectsData.map((project) => (
            <div
              key={project.id}
              className="bg-[#FFFFFF] border border-[#000000] rounded p-6 sm:p-8 flex flex-col justify-between h-full shadow-xs hover:shadow-sm transition-shadow"
            >
              <div>
                {/* Status Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#000000]/20 pb-4 mb-5">
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded border border-[#000000] bg-[#F2F2F2] font-label-caption text-[11px] font-semibold uppercase tracking-wider text-[#282914]">
                    <span
                      className={cn(
                        "w-2 h-2 rounded-full",
                        project.badgeVariant === "alert"
                          ? "bg-[#ba1a1a]"
                          : "bg-[#282914]"
                      )}
                    />
                    <span>{project.badge}</span>
                  </div>
                  <span className="font-label-caption text-xs uppercase tracking-widest text-[#282914]/70 font-semibold">
                    {project.number}
                  </span>
                </div>

                {/* Project Title & Subtitle */}
                <div className="flex items-baseline justify-between mb-2">
                  <h3 className="font-heading-card text-heading-card text-[#282914]">
                    {project.title}
                  </h3>
                  <span className="font-label-caption text-[11px] uppercase tracking-wider text-[#282914]/60 font-medium">
                    {project.subtitle}
                  </span>
                </div>

                {/* Description */}
                <p className="font-body-md text-sm sm:text-base text-[#282914]/85 mb-5 leading-relaxed">
                  {project.description}
                </p>

                {/* PREVIEW: Servixo Telemetry */}
                {project.id === "servixo" && (
                  <div className="w-full bg-[#F2F2F2] border border-[#000000] rounded p-3 mb-5 flex flex-col gap-2.5 shadow-xs font-body-md">
                    <div className="flex items-center justify-between border-b border-[#000000]/20 pb-2">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full border border-[#000000] bg-[#282914]" />
                        <span className="w-2 h-2 rounded-full border border-[#000000] bg-[#F2F2F2]" />
                        <span className="w-2 h-2 rounded-full border border-[#000000] bg-[#F2F2F2]" />
                        <span className="font-label-caption text-[10px] font-bold uppercase tracking-wider text-[#282914] ml-1.5">
                          SRV // DISPATCH ENGINE v2.4
                        </span>
                      </div>
                      <span className="px-2 py-0.5 rounded bg-[#282914] text-[#F2F2F2] font-label-caption text-[9px] font-semibold uppercase tracking-wider">
                        SYNCED · LIVE
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 text-center border-b border-[#000000]/10 pb-2">
                      <div className="border border-[#000000] rounded p-1.5 bg-[#F2F2F2]">
                        <span className="block text-[9px] uppercase tracking-wider font-label-caption text-[#282914]/70">
                          Active Jobs
                        </span>
                        <span className="font-bold text-[12px] text-[#282914]">
                          28 Active
                        </span>
                      </div>
                      <div className="border border-[#000000] rounded p-1.5 bg-[#282914] text-[#F2F2F2]">
                        <span className="block text-[9px] uppercase tracking-wider font-label-caption text-[#F2F2F2]/70">
                          Techs Deployed
                        </span>
                        <span className="font-bold text-[12px] text-[#F2F2F2]">
                          19 / 20
                        </span>
                      </div>
                      <div className="border border-[#000000] rounded p-1.5 bg-[#F2F2F2]">
                        <span className="block text-[9px] uppercase tracking-wider font-label-caption text-[#282914]/70">
                          SLA Rate
                        </span>
                        <span className="font-bold text-[12px] text-[#282914]">
                          99.8%
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <div className="border border-[#000000] rounded p-2 bg-[#F2F2F2] flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2">
                          <span className="font-label-caption text-[9px] font-bold px-1.5 py-0.5 rounded bg-[#282914] text-[#F2F2F2]">
                            ROUTER
                          </span>
                          <span className="font-medium text-[11px] text-[#282914]">
                            Central Boiler Replacement #502
                          </span>
                        </div>
                        <span className="font-label-caption text-[9px] font-semibold uppercase px-1.5 py-0.5 rounded border border-[#000000] bg-[#F2F2F2] text-[#282914]">
                          DISPATCHED
                        </span>
                      </div>
                      <div className="border border-[#000000] rounded p-2 bg-[#282914] text-[#F2F2F2] flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2">
                          <span className="font-label-caption text-[9px] font-bold px-1.5 py-0.5 rounded border border-[#F2F2F2]/30 text-[#F2F2F2]">
                            SYNC
                          </span>
                          <span className="font-medium text-[11px] text-[#F2F2F2]">
                            Automated Calendar &amp; SMS Handshake
                          </span>
                        </div>
                        <span className="font-label-caption text-[9px] font-semibold uppercase px-1.5 py-0.5 rounded bg-[#F2F2F2] text-[#282914]">
                          VERIFIED
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[10px] font-label-caption text-[#282914]/80 pt-1 border-t border-[#000000]/10">
                      <span className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#282914]" />
                        DISPATCH PIN: LAT 51.507
                      </span>
                      <span className="font-bold text-[#282914]">
                        AUTOMATED SCHEDULING
                      </span>
                    </div>
                  </div>
                )}

                {/* PREVIEW: WACRM Telemetry */}
                {project.id === "wacrm" && (
                  <div className="w-full bg-[#F2F2F2] border border-[#000000] rounded p-3 mb-5 flex flex-col gap-2.5 shadow-xs font-body-md">
                    <div className="flex items-center justify-between border-b border-[#000000]/20 pb-2">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full border border-[#000000] bg-[#282914]" />
                        <span className="w-2 h-2 rounded-full border border-[#000000] bg-[#F2F2F2]" />
                        <span className="w-2 h-2 rounded-full border border-[#000000] bg-[#F2F2F2]" />
                        <span className="font-label-caption text-[10px] font-bold uppercase tracking-wider text-[#282914] ml-1.5">
                          WACRM // FLOW ENGINE v1.4
                        </span>
                      </div>
                      <span className="px-2 py-0.5 rounded bg-[#282914] text-[#F2F2F2] font-label-caption text-[9px] font-semibold uppercase tracking-wider">
                        WEBHOOK: LIVE
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <div className="border border-[#000000] rounded p-2 bg-[#F2F2F2] flex flex-col justify-between">
                        <div className="flex items-center justify-between border-b border-[#000000]/10 pb-1 mb-1.5">
                          <span className="font-label-caption text-[9px] uppercase font-bold text-[#282914]">
                            INBOUND LEAD #892
                          </span>
                          <span className="font-label-caption text-[8px] font-semibold uppercase px-1 py-0.5 rounded bg-[#282914] text-[#F2F2F2]">
                            HIGH PRIORITY
                          </span>
                        </div>
                        <p className="font-body-md text-[11px] text-[#282914] leading-tight mb-2">
                          &ldquo;Requesting quotation for 5 units, commercial installation schedule.&rdquo;
                        </p>
                        <div className="flex items-center justify-between text-[9px] font-label-caption text-[#282914]/70 pt-1 border-t border-[#000000]/10">
                          <span>+44 7911 204918</span>
                          <span className="font-bold text-[#282914]">NEW ENTRY</span>
                        </div>
                      </div>

                      <div className="border border-[#000000] rounded p-2 bg-[#282914] text-[#F2F2F2] flex flex-col gap-1.5 justify-center">
                        <div className="border border-[#F2F2F2]/20 rounded p-1 text-[9px] font-label-caption flex items-center justify-between">
                          <span className="text-[#F2F2F2]/70">01 INTAKE</span>
                          <span className="font-bold">Trigger: Webhook</span>
                        </div>
                        <div className="border border-[#F2F2F2]/30 rounded p-1 text-[9px] font-label-caption bg-[#F2F2F2] text-[#282914] flex items-center justify-between">
                          <span className="text-[#282914]/70">02 CLASSIFY</span>
                          <span className="font-bold">Commercial Enquiry</span>
                        </div>
                        <div className="border border-[#F2F2F2]/20 rounded p-1 text-[9px] font-label-caption flex items-center justify-between">
                          <span className="text-[#F2F2F2]/70">03 NOTIFY</span>
                          <span className="font-bold">Slack &amp; Hubspot Synced</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[10px] font-label-caption text-[#282914]/80 pt-1 border-t border-[#000000]/10">
                      <span className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#282914]" />
                        RUNTIME: 42ms
                      </span>
                      <span className="font-bold text-[#282914]">
                        NEXT: DISPATCH_PROPOSAL
                      </span>
                    </div>
                  </div>
                )}

                {/* PREVIEW: DermoAI Image Preview */}
                {project.id === "dermoai" && (
                  <div className="w-full border border-[#000000] rounded overflow-hidden mb-5 bg-[#F2F2F2] group">
                    <div className="flex items-center justify-between px-3 py-1.5 border-b border-[#000000]/20 bg-[#F2F2F2]">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full border border-[#000000] bg-[#282914]" />
                        <span className="w-2 h-2 rounded-full border border-[#000000] bg-[#F2F2F2]" />
                        <span className="w-2 h-2 rounded-full border border-[#000000] bg-[#F2F2F2]" />
                        <span className="font-label-caption text-[10px] font-bold uppercase tracking-wider text-[#282914] ml-1.5">
                          dermo.ai // LIVE PRODUCT
                        </span>
                      </div>
                      <span className="font-label-caption text-[9px] uppercase tracking-wider text-[#282914]/70 font-semibold">
                        PREVIEW
                      </span>
                    </div>
                    <div className="w-full aspect-[16/10] bg-[#F2F2F2] flex items-center justify-center overflow-hidden relative">
                      <Image
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBheTGcpbJrvNYgHes4cyKX0uCVk7UWX4wQp5D1YO0BKhN4O1YWtN-vpVdEdq-es3x93jTz2DKPJnbA2Y2cN01g2EhyyhJ-t3n5WZL2w0IpJvfkOOjkssVMAX70h_nqjogTRiiXxFNWZpWqLH6bN-D517DTB1v8lU7ZkWlCTw3cDRxl1qxiQMmSS5NBOC-f48GzJDfe2AvPRvfTkxO6xkTHmZPLauKGQAMDqOBFIxj-ibp2TCflJw4"
                        alt="Dermo AI Product Preview"
                        fill
                        unoptimized
                        className="w-full h-full object-cover object-top hover:scale-[1.02] transition-transform duration-200"
                      />
                    </div>
                  </div>
                )}

                {/* PREVIEW: Sendry Image Preview */}
                {project.id === "sendry" && (
                  <div className="w-full border border-[#000000] rounded overflow-hidden mb-5 bg-[#F2F2F2] group">
                    <div className="flex items-center justify-between px-3 py-1.5 border-b border-[#000000]/20 bg-[#F2F2F2]">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full border border-[#000000] bg-[#282914]" />
                        <span className="w-2 h-2 rounded-full border border-[#000000] bg-[#F2F2F2]" />
                        <span className="w-2 h-2 rounded-full border border-[#000000] bg-[#F2F2F2]" />
                        <span className="font-label-caption text-[10px] font-bold uppercase tracking-wider text-[#282914] ml-1.5">
                          sendry.io // LIVE SYSTEM
                        </span>
                      </div>
                      <span className="font-label-caption text-[9px] uppercase tracking-wider text-[#282914]/70 font-semibold">
                        OBSERVABILITY
                      </span>
                    </div>
                    <div className="w-full aspect-[16/10] bg-[#F2F2F2] flex items-center justify-center overflow-hidden relative">
                      <Image
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBTBogL-Xxx5ufnx0THEvU6r4v3MZEIzn-c0dMHqrxSlpCZdBkFP_GoFmMp34_ke0Gd02BNZxNjF26dqQrA6yJDFL2zKjRFdgXKnmIucRgxs8ueLqSLxChH0LIKnvv-nra1tfUHNUYVhMs7ig3D6S3Y1a6YiGS0qAtgDRJ2kRFAASOwtqGpuPDXFGUdbpBtAGxpNYhu5SOeeFLw-bwECfo0OSQmWXUKvQgtMQzmeLK2o6CF3lfjTFM"
                        alt="Sendry API Observability Dashboard Preview"
                        fill
                        unoptimized
                        className="w-full h-full object-cover object-top hover:scale-[1.02] transition-transform duration-200"
                      />
                    </div>
                  </div>
                )}

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap items-center gap-1.5 mb-6 pt-1">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded bg-[#F2F2F2] border border-[#000000]/30 font-label-caption text-[11px] text-[#282914]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="border-t border-[#000000]/20 pt-4 flex items-center justify-between">
                <a
                  href={project.ctaHref}
                  target={project.ctaHref.startsWith("http") ? "_blank" : undefined}
                  rel={project.ctaHref.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="inline-flex items-center gap-2 font-label-btn text-label-btn text-[#282914] hover:text-[#000000] transition-colors group"
                >
                  <span>{project.ctaText}</span>
                  <Icon
                    name="arrow_forward"
                    size={16}
                    className="group-hover:translate-x-0.5 transition-transform"
                  />
                </a>

                {project.id === "dermoai" ? (
                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded border border-[#000000]/30 bg-[#F2F2F2] font-label-caption text-[10px] text-[#282914]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ba1a1a]" />
                    <span>Building</span>
                  </span>
                ) : project.id === "sendry" ? (
                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded border border-[#000000]/30 bg-[#F2F2F2] font-label-caption text-[10px] text-[#282914]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#282914]" />
                    <span>All Systems Operational</span>
                  </span>
                ) : (
                  <span className="font-label-caption text-[11px] uppercase tracking-wider text-[#282914]/60">
                    {project.footerMeta}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
