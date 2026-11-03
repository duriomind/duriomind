"use client";

import * as React from "react";
import Image from "next/image";
import { projectsData, Project } from "@/data/projects";
import { cn } from "@/lib/utils";

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = React.useState<Project | null>(null);

  return (
    <section
      className="w-full px-4 sm:px-6 lg:px-8 py-16 lg:py-20 border-b border-[#000000]"
      id="projects"
    >
      <div className="max-w-[1240px] mx-auto">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <span className="font-mono text-xs uppercase tracking-widest text-[#282914] block mb-2 font-bold">
            SELECTED WORK & PRODUCT BUILDS
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#282914] tracking-tight mb-3 leading-[1.15]">
            Real workflows. Useful digital products.
          </h2>
          <p className="text-base sm:text-lg text-[#282914]/85 leading-relaxed">
            A mix of client work, product builds and live demo concepts. Each
            project is clearly labelled so visitors understand its current status.
          </p>
        </div>

        {/* 2-Column Grid of 4 Projects */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {projectsData.map((project) => (
            <div
              key={project.id}
              className="bg-[#FFFFFF] border border-[#000000] rounded-sm p-6 sm:p-8 flex flex-col justify-between h-full shadow-sm hover:shadow-md transition-shadow"
            >
              <div>
                {/* Status Header Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#000000]/15 pb-4 mb-5">
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-sm border border-[#000000] bg-[#F2F2F2] font-mono text-[11px] font-semibold uppercase tracking-wider text-[#282914]">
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
                  <span className="font-mono text-xs uppercase tracking-widest text-[#282914]/70 font-semibold">
                    {project.number}
                  </span>
                </div>

                {/* Project Title & Subtitle */}
                <div className="flex items-baseline justify-between mb-2">
                  <h3 className="text-2xl font-bold text-[#282914]">
                    {project.title}
                  </h3>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#282914]/60 font-medium">
                    {project.subtitle}
                  </span>
                </div>

                {/* Description */}
                <p className="text-sm sm:text-base text-[#282914]/85 mb-5 leading-relaxed">
                  {project.description}
                </p>

                {/* Visual Preview: Telemetry or Image */}
                {project.previewType === "telemetry" && project.telemetryData && (
                  <div className="w-full bg-[#F2F2F2] border border-[#000000] rounded-sm p-3.5 mb-5 flex flex-col gap-2.5 shadow-xs">
                    {/* Telemetry Header */}
                    <div className="flex items-center justify-between border-b border-[#000000]/15 pb-2">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full border border-[#000000] bg-[#282914]" />
                        <span className="w-2 h-2 rounded-full border border-[#000000] bg-[#F2F2F2]" />
                        <span className="w-2 h-2 rounded-full border border-[#000000] bg-[#F2F2F2]" />
                        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#282914] ml-1.5">
                          {project.telemetryData.engineName}
                        </span>
                      </div>
                      <span className="px-2 py-0.5 rounded-sm bg-[#282914] text-[#F2F2F2] font-mono text-[9px] font-semibold uppercase tracking-wider">
                        {project.telemetryData.engineTag}
                      </span>
                    </div>

                    {/* Stats Grid */}
                    {project.telemetryData.stats && (
                      <div className="grid grid-cols-3 gap-2 text-center border-b border-[#000000]/10 pb-2">
                        {project.telemetryData.stats.map((stat, sIdx) => (
                          <div
                            key={sIdx}
                            className={cn(
                              "border border-[#000000] rounded-sm p-1.5",
                              stat.highlight
                                ? "bg-[#282914] text-[#F2F2F2]"
                                : "bg-[#FFFFFF] text-[#282914]"
                            )}
                          >
                            <span
                              className={cn(
                                "block text-[9px] uppercase tracking-wider font-mono",
                                stat.highlight
                                  ? "text-[#F2F2F2]/70"
                                  : "text-[#282914]/70"
                              )}
                            >
                              {stat.label}
                            </span>
                            <span className="font-bold text-[12px]">
                              {stat.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Feed Rows */}
                    {project.telemetryData.feedItems && (
                      <div className="flex flex-col gap-1.5">
                        {project.telemetryData.feedItems.map((item, fIdx) => (
                          <div
                            key={fIdx}
                            className={cn(
                              "border border-[#000000] rounded-sm p-2 flex items-center justify-between text-xs",
                              item.highlight
                                ? "bg-[#282914] text-[#F2F2F2]"
                                : "bg-[#FFFFFF] text-[#282914]"
                            )}
                          >
                            <div className="flex items-center gap-2 truncate pr-2">
                              <span
                                className={cn(
                                  "font-mono text-[9px] font-bold px-1.5 py-0.5 rounded-xs shrink-0",
                                  item.highlight
                                    ? "border border-[#F2F2F2]/30 text-[#F2F2F2]"
                                    : "bg-[#282914] text-[#F2F2F2]"
                                )}
                              >
                                {item.label}
                              </span>
                              <span className="font-medium text-[11px] truncate">
                                {item.text}
                              </span>
                            </div>
                            <span
                              className={cn(
                                "font-mono text-[9px] font-semibold uppercase px-1.5 py-0.5 rounded-xs shrink-0",
                                item.highlight
                                  ? "bg-[#FFFFFF] text-[#282914]"
                                  : "border border-[#000000] bg-[#F2F2F2] text-[#282914]"
                              )}
                            >
                              {item.badge}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Telemetry Footer */}
                    <div className="flex items-center justify-between text-[10px] font-mono text-[#282914]/80 pt-1 border-t border-[#000000]/10">
                      <span className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#282914]" />
                        {project.telemetryData.subnote}
                      </span>
                      <span className="font-bold text-[#282914]">
                        {project.telemetryData.statusLabel}
                      </span>
                    </div>
                  </div>
                )}

                {/* Visual Preview: Image */}
                {project.previewType === "image" && project.imageUrl && (
                  <div className="w-full border border-[#000000] rounded-sm overflow-hidden mb-5 bg-[#F2F2F2] group shadow-xs">
                    <div className="flex items-center justify-between px-3 py-1.5 border-b border-[#000000]/15 bg-[#F2F2F2]">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full border border-[#000000] bg-[#282914]" />
                        <span className="w-2 h-2 rounded-full border border-[#000000] bg-[#F2F2F2]" />
                        <span className="w-2 h-2 rounded-full border border-[#000000] bg-[#F2F2F2]" />
                        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#282914] ml-1.5">
                          {project.title.toLowerCase()}.io // LIVE PRODUCT
                        </span>
                      </div>
                      <span className="font-mono text-[9px] uppercase tracking-wider text-[#282914]/70 font-semibold">
                        PREVIEW
                      </span>
                    </div>
                    <div className="w-full aspect-[16/10] bg-[#F2F2F2] relative overflow-hidden">
                      <Image
                        src={project.imageUrl}
                        alt={project.imageAlt || project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 600px"
                        className="object-cover object-top hover:scale-[1.02] transition-transform duration-300"
                        unoptimized
                      />
                    </div>
                  </div>
                )}

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap items-center gap-1.5 mb-6 pt-1">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded-xs bg-[#F2F2F2] border border-[#000000]/30 font-mono text-[11px] text-[#282914]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Bottom Bar */}
              <div className="border-t border-[#000000]/15 pt-4 flex items-center justify-between">
                <a
                  href={project.ctaHref}
                  target={project.ctaHref.startsWith("http") ? "_blank" : undefined}
                  rel={project.ctaHref.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="inline-flex items-center gap-2 font-semibold text-sm text-[#282914] hover:text-[#000000] transition-colors group"
                >
                  <span>{project.ctaText}</span>
                  <span className="material-symbols-outlined text-[16px] group-hover:translate-x-0.5 transition-transform">
                    arrow_forward
                  </span>
                </a>

                {project.id === "dermoai" ? (
                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-sm border border-[#000000]/30 bg-[#F2F2F2] font-mono text-[10px] text-[#282914]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ba1a1a]" />
                    <span>Building</span>
                  </span>
                ) : (
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#282914]/60">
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

