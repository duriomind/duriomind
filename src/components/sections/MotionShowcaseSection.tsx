"use client";

import * as React from "react";

interface SceneBeat {
  caption: string;
  durationMs: number;
}

interface DemoScene {
  id: string;
  label: string;
  channelTitle: string;
  channelSubtitle: string;
  beats: SceneBeat[];
}

const DEMO_SCENES: DemoScene[] = [
  {
    id: "whatsapp",
    label: "01 · WhatsApp + Cal.com",
    channelTitle: "Duriomind AI Desk",
    channelSubtitle: "Official WhatsApp API · Verified",
    beats: [
      { caption: "Inbound Request", durationMs: 1700 },
      { caption: "Checks Cal.com", durationMs: 1700 },
      { caption: "Booked & Synced", durationMs: 2200 },
    ],
  },
  {
    id: "voice",
    label: "02 · 24/7 Voice Triage",
    channelTitle: "Inbound Voice Agent",
    channelSubtitle: "Connected · Live Audio",
    beats: [
      { caption: "Answers Instant", durationMs: 1600 },
      { caption: "Qualifies Urgency", durationMs: 1800 },
      { caption: "Routes to Team", durationMs: 2200 },
    ],
  },
  {
    id: "workflow",
    label: "03 · CRM & API Sync",
    channelTitle: "Workflow Engine",
    channelSubtitle: "Cal.com → CRM → Alerts",
    beats: [
      { caption: "Slot Locked", durationMs: 1600 },
      { caption: "CRM Updated", durationMs: 1800 },
      { caption: "Team Notified", durationMs: 2200 },
    ],
  },
];

function playSoftChime(freq: number) {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.035, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.22);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.24);
    setTimeout(() => ctx.close().catch(() => {}), 300);
  } catch {
    // Ignore audio errors if blocked by browser autoplay policy
  }
}

export function MotionShowcaseSection() {
  const [sceneIdx, setSceneIdx] = React.useState(0);
  const [beatIdx, setBeatIdx] = React.useState(0);
  const [playing, setPlaying] = React.useState(true);
  const [muted, setMuted] = React.useState(true);
  const [inView, setInView] = React.useState(true);
  const sectionRef = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    const el = sectionRef.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => setInView(e.isIntersecting));
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  React.useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced || !playing || !inView) return;

    const scene = DEMO_SCENES[sceneIdx];
    const currentBeat = scene.beats[beatIdx];
    const timer = window.setTimeout(() => {
      if (beatIdx < scene.beats.length - 1) {
        const nextBeat = beatIdx + 1;
        setBeatIdx(nextBeat);
        if (!muted) playSoftChime(520 + nextBeat * 110);
      } else {
        const nextScene = (sceneIdx + 1) % DEMO_SCENES.length;
        setSceneIdx(nextScene);
        setBeatIdx(0);
        if (!muted) playSoftChime(440);
      }
    }, currentBeat.durationMs);

    return () => window.clearTimeout(timer);
  }, [sceneIdx, beatIdx, playing, muted, inView]);

  const activeScene = DEMO_SCENES[sceneIdx];
  const activeCaption = activeScene.beats[beatIdx]?.caption ?? "Live Demo";

  const handleSelectScene = (idx: number) => {
    setSceneIdx(idx);
    setBeatIdx(0);
    if (!muted) playSoftChime(480);
  };

  const handleToggleMute = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    if (!nextMuted) playSoftChime(587);
  };

  return (
    <section
      ref={sectionRef}
      id="demo"
      className="w-full bg-[#FFFFFF] scroll-mt-16"
      aria-labelledby="motion-demo-heading"
    >
      <div className="site-frame px-4 sm:px-8 lg:px-12 py-14 lg:py-20">
        {/* Header Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#6594AA]/15 border border-[#19446A]/20 font-label-caption text-[11px] uppercase tracking-widest text-[#19446A] mb-3 font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-[#11503F]" />
              02 · MOTION PRODUCT SHOWCASE
            </span>
            <h2
              id="motion-demo-heading"
              className="font-heading-section text-heading-section text-[#071B2B] tracking-tight mb-2.5"
            >
              See Duriomind in action.
            </h2>
            <p className="font-body-md text-sm sm:text-base text-[#071B2B]/75 leading-relaxed">
              Watch how Duriomind connects WhatsApp conversations, voice AI
              calls, Cal.com scheduling, and your CRM in one live workflow.
            </p>
          </div>

          {/* Interactive Chapter Tabs */}
          <div
            className="flex flex-wrap lg:flex-nowrap items-center gap-2 shrink-0"
            role="tablist"
            aria-label="Demo Scenes"
          >
            {DEMO_SCENES.map((scene, idx) => {
              const active = idx === sceneIdx;
              return (
                <button
                  key={scene.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectScene(idx)}
                  className={`whitespace-nowrap px-3.5 py-2 rounded-full font-label-caption text-[11px] uppercase tracking-wider font-semibold transition-colors duration-150 cursor-pointer ${
                    active
                      ? "bg-[#071B2B] text-[#FFFFFF] shadow-xs"
                      : "bg-[#F4F7FA] text-[#071B2B]/80 border border-[#071B2B]/12 hover:bg-[#11503F] hover:text-[#FFFFFF] hover:border-[#11503F]"
                  }`}
                >
                  {scene.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Motion-Graphic Video Stage */}
        <div className="relative rounded-2xl border border-[#071B2B]/14 bg-[#FFFFFF] overflow-hidden shadow-sm min-h-[470px] sm:min-h-[540px] flex flex-col items-center justify-center px-4 py-10 sm:py-12">
          {/* Bottom Ambient Brand Gradient Glow */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 95% 58% at 50% 105%, rgba(17,80,63,0.22) 0%, rgba(101,148,170,0.16) 42%, rgba(255,255,255,0) 76%)",
            }}
            aria-hidden="true"
          />

          {/* Subtle Architectural Grid Overlay */}
          <div
            className="pointer-events-none absolute inset-0 opacity-35"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(7,27,43,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(7,27,43,0.04) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
            aria-hidden="true"
          />

          {/* Floating Channel & Integration Badges */}
          <div
            className={`hidden md:flex items-center justify-center w-14 h-14 rounded-2xl bg-[#25D366] text-[#FFFFFF] shadow-[0_14px_30px_-8px_rgba(37,211,102,0.5)] absolute left-[5%] lg:left-[8%] xl:left-[16%] top-[44%] transition-all duration-500 ${
              sceneIdx === 0
                ? "scale-110 opacity-100 -translate-y-2"
                : "scale-95 opacity-75 translate-y-1"
            }`}
            aria-hidden="true"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
              <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
            </svg>
          </div>

          <div
            className={`hidden md:flex flex-col gap-2.5 absolute right-[4%] lg:right-[6%] xl:right-[14%] top-[34%] transition-all duration-500 ${
              sceneIdx >= 1
                ? "opacity-100 translate-y-0"
                : "opacity-80 translate-y-2"
            }`}
            aria-hidden="true"
          >
            <div
              className={`px-3.5 py-2 rounded-xl border shadow-sm flex items-center gap-2.5 transition-all duration-300 ${
                sceneIdx === 1
                  ? "bg-[#071B2B] text-[#FFFFFF] border-[#11503F] scale-105"
                  : "bg-[#FFFFFF]/95 text-[#071B2B] border-[#071B2B]/12"
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-[#11503F] ring-2 ring-[#6594AA]/40" />
              <span className="font-label-caption text-[11px] font-bold">
                Voice AI · 24/7
              </span>
            </div>
            <div
              className={`px-3.5 py-2 rounded-xl border shadow-sm flex items-center gap-2.5 transition-all duration-300 ${
                sceneIdx === 2
                  ? "bg-[#071B2B] text-[#FFFFFF] border-[#11503F] scale-105"
                  : "bg-[#FFFFFF]/95 text-[#071B2B] border-[#071B2B]/12"
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-[#6594AA]" />
              <span className="font-label-caption text-[11px] font-bold">
                Cal.com + CRM Sync
              </span>
            </div>
          </div>

          {/* Centered Smartphone Motion Stage */}
          <div className="relative z-10 w-[264px] sm:w-[286px] h-[460px] rounded-[40px] border-[6px] border-[#071B2B] bg-[#F4F7FA] shadow-[0_28px_65px_-16px_rgba(7,27,43,0.38)] flex flex-col overflow-hidden">
            {/* iOS Status Bar & Dynamic Island */}
            <div className="px-5 pt-2.5 pb-1.5 flex items-center justify-between text-[10px] font-semibold text-[#071B2B] bg-[#FFFFFF]">
              <span>9:41</span>
              <span className="w-16 h-4 rounded-full bg-[#071B2B] block" />
              <span className="font-mono text-[9px]">5G</span>
            </div>

            {/* Channel Header */}
            <div className="px-4 py-2.5 border-b border-[#071B2B]/10 bg-[#FFFFFF] flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-full bg-[#19446A] text-[#FFFFFF] font-bold text-[10px] flex items-center justify-center shrink-0">
                DM
              </span>
              <div className="min-w-0">
                <div className="text-[11px] font-bold text-[#071B2B] truncate flex items-center gap-1">
                  <span>{activeScene.channelTitle}</span>
                  <span className="text-[#11503F]">✓</span>
                </div>
                <div className="text-[9px] text-[#071B2B]/65 truncate">
                  {activeScene.channelSubtitle}
                </div>
              </div>
            </div>

            {/* Animated Scene Body */}
            <div className="flex-1 p-3.5 flex flex-col justify-between bg-[#F4F7FA]">
              {sceneIdx === 0 && (
                <div className="space-y-2.5">
                  <div className="mx-auto w-fit px-2.5 py-0.5 rounded-full bg-[#FFFFFF] border border-[#071B2B]/10 text-[9px] text-[#071B2B]/75 font-medium">
                    Today
                  </div>
                  <div className="bg-[#FFFFFF] border border-[#071B2B]/10 rounded-2xl rounded-tl-sm p-3 shadow-xs transition-all duration-300">
                    <p className="text-[11px] text-[#071B2B] leading-snug">
                      Hi! Can I reschedule my consultation to 4 PM tomorrow?
                    </p>
                    <span className="block text-right text-[8px] text-[#071B2B]/70 mt-1">
                      10:24 AM
                    </span>
                  </div>

                  {beatIdx === 1 && (
                    <div className="ml-auto w-fit bg-[#19446A] text-[#FFFFFF] rounded-2xl rounded-tr-sm px-3.5 py-2 text-[10px] font-medium flex items-center gap-1.5 shadow-xs">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FFFFFF]/80 animate-pulse" />
                      <span>Checking Cal.com availability...</span>
                    </div>
                  )}

                  {beatIdx >= 2 && (
                    <div className="ml-auto bg-[#11503F] text-[#FFFFFF] rounded-2xl rounded-tr-sm p-3 shadow-xs space-y-2">
                      <p className="text-[11px] leading-snug">
                        Done — moved your Cal.com booking to{" "}
                        <strong>Tomorrow 4:00 PM</strong> and updated your CRM
                        record.
                      </p>
                      <div className="px-2 py-1 rounded-md bg-[#071B2B]/35 text-[9px] font-mono flex items-center justify-between">
                        <span>CAL.COM · CONFIRMED</span>
                        <span>✓✓</span>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {sceneIdx === 1 && (
                <div className="flex-1 rounded-2xl bg-[#071B2B] text-[#FFFFFF] p-4 flex flex-col justify-between">
                  <div className="text-center pt-1">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#11503F] text-[9px] font-mono uppercase tracking-wider mb-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#25D366] animate-pulse" />
                      {beatIdx === 0
                        ? "Answering Call"
                        : beatIdx === 1
                          ? "Triaging Request"
                          : "Team Escalated"}
                    </span>
                    <div className="text-xs font-bold">+61 4•• ••• 819</div>
                    <div className="text-[10px] text-[#9AC2D5]">
                      After-Hours Service Desk
                    </div>
                  </div>

                  {/* Animated Voice Waveform */}
                  <div className="flex items-center justify-center gap-1.5 h-12 my-2">
                    {[18, 34, 24, 42, 28, 38, 20, 30, 16].map((h, i) => (
                      <span
                        key={i}
                        className="wave-bar w-1 rounded-full bg-[#6594AA]"
                        style={{
                          height: `${h}px`,
                          animationPlayState: playing ? "running" : "paused",
                        }}
                      />
                    ))}
                  </div>

                  <div className="rounded-xl bg-[#FFFFFF]/10 border border-[#6594AA]/30 p-3 space-y-1.5">
                    <div className="text-[9px] font-mono text-[#9AC2D5]">
                      LIVE TRANSCRIPT
                    </div>
                    <p className="text-[10.5px] leading-snug text-[#FFFFFF]/90">
                      {beatIdx === 0
                        ? "“Hi, thanks for calling. How can I help today?”"
                        : beatIdx === 1
                          ? "“Burst pipe reported — flagged urgent priority.”"
                          : "“Booked morning callback & alerted on-call lead.”"}
                    </p>
                  </div>
                </div>
              )}

              {sceneIdx === 2 && (
                <div className="space-y-2.5">
                  <div className="rounded-xl bg-[#FFFFFF] border border-[#071B2B]/12 p-2.5 shadow-xs">
                    <div className="flex items-center justify-between text-[9px] font-mono text-[#19446A] mb-1">
                      <span>01 · CAL.COM TRIGGER</span>
                      <span className="text-[#11503F] font-bold">LIVE</span>
                    </div>
                    <div className="text-[11px] font-semibold text-[#071B2B]">
                      Discovery Call · Thu 2:00 PM
                    </div>
                  </div>

                  <div
                    className={`rounded-xl border p-2.5 transition-all duration-300 ${
                      beatIdx >= 1
                        ? "bg-[#FFFFFF] border-[#19446A]/35 shadow-xs opacity-100"
                        : "bg-[#FFFFFF]/50 border-[#071B2B]/10 opacity-50"
                    }`}
                  >
                    <div className="text-[9px] font-mono text-[#19446A] mb-1">
                      02 · CRM ENRICHMENT
                    </div>
                    <div className="text-[11px] font-semibold text-[#071B2B]">
                      Zoho / HubSpot Deal Updated
                    </div>
                  </div>

                  <div
                    className={`rounded-xl border p-2.5 transition-all duration-300 ${
                      beatIdx >= 2
                        ? "bg-[#11503F] border-[#11503F] text-[#FFFFFF] shadow-xs opacity-100"
                        : "bg-[#FFFFFF]/50 border-[#071B2B]/10 text-[#071B2B] opacity-50"
                    }`}
                  >
                    <div className="text-[9px] font-mono opacity-85 mb-1">
                      03 · WHATSAPP &amp; TEAM ALERT
                    </div>
                    <div className="text-[11px] font-semibold">
                      Confirmation Sent · 180ms Sync
                    </div>
                  </div>
                </div>
              )}

              {/* Scene-Aware Bottom Status / Input Bar */}
              {sceneIdx === 0 ? (
                <div className="mt-3 px-3 py-1.5 rounded-full bg-[#FFFFFF] border border-[#071B2B]/15 flex items-center justify-between text-[10px] font-medium text-[#071B2B]/75">
                  <span>+ Message</span>
                  <span className="w-5 h-5 rounded-full bg-[#19446A] text-[#FFFFFF] flex items-center justify-center text-[9px]">
                    →
                  </span>
                </div>
              ) : sceneIdx === 1 ? (
                <div className="mt-3 px-3 py-1.5 rounded-full bg-[#FFFFFF] border border-[#071B2B]/15 flex items-center justify-between text-[9.5px] font-medium text-[#071B2B]/80">
                  <span>End-to-End Call Guardrails</span>
                  <span className="w-2 h-2 rounded-full bg-[#11503F]" />
                </div>
              ) : (
                <div className="mt-3 px-3 py-1.5 rounded-full bg-[#FFFFFF] border border-[#071B2B]/15 flex items-center justify-between text-[9.5px] font-medium text-[#071B2B]/80">
                  <span>Webhook Sync · 200 OK</span>
                  <span className="w-5 h-5 rounded-full bg-[#11503F] text-[#FFFFFF] flex items-center justify-center text-[9px]">
                    ✓
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Bottom-Center Synchronized Caption Pill */}
          <div className="relative z-20 mt-5">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl bg-[#071B2B] text-[#FFFFFF] border border-[#6594AA]/30 shadow-md font-display text-xs sm:text-sm font-semibold tracking-tight">
              <span className="w-1.5 h-1.5 rounded-full bg-[#25D366]" />
              <span>{activeCaption}</span>
            </span>
          </div>

          {/* Bottom-Right Playback Controls */}
          <div className="mt-4 lg:mt-0 lg:absolute lg:bottom-5 lg:right-5 z-20 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Pause motion demo" : "Play motion demo"}
              className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full bg-[#071B2B] text-[#FFFFFF] border border-[#FFFFFF]/15 text-xs font-semibold hover:bg-[#11503F] transition-colors cursor-pointer shadow-sm"
            >
              <span>{playing ? "Pause" : "Play"}</span>
            </button>
            <button
              type="button"
              onClick={handleToggleMute}
              aria-label={muted ? "Unmute demo chimes" : "Mute demo chimes"}
              className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full bg-[#071B2B] text-[#FFFFFF] border border-[#FFFFFF]/15 text-xs font-semibold hover:bg-[#11503F] transition-colors cursor-pointer shadow-sm"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {muted ? (
                  <>
                    <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" />
                    <line x1="22" x2="16" y1="9" y2="15" />
                    <line x1="16" x2="22" y1="9" y2="15" />
                  </>
                ) : (
                  <>
                    <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" />
                    <path d="M16 9a5 5 0 0 1 0 6" />
                    <path d="M19.364 18.364a9 9 0 0 0 0-12.728" />
                  </>
                )}
              </svg>
              <span>{muted ? "Unmute" : "Sound On"}</span>
            </button>
          </div>

          {/* 3-Chapter Progress Bar along bottom */}
          <div
            className="absolute bottom-0 left-0 right-0 h-1 grid grid-cols-3 bg-[#071B2B]/10"
            aria-hidden="true"
          >
            {DEMO_SCENES.map((scene, idx) => (
              <div
                key={scene.id}
                className={`h-full transition-all duration-300 ${
                  idx < sceneIdx
                    ? "bg-[#11503F]"
                    : idx === sceneIdx
                      ? "bg-[#19446A]"
                      : "bg-transparent"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
