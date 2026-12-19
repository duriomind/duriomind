"use client";

import * as React from "react";
import { siteConfig } from "@/data/site-config";
import { CalBookingWidget } from "@/components/sections/CalBookingWidget";

export function ContactSection() {
  const [activeTab, setActiveTab] = React.useState<"cal" | "brief">("cal");
  const [interest, setInterest] = React.useState("voice");
  const [submitting, setSubmitting] = React.useState(false);
  const [submittedRef, setSubmittedRef] = React.useState<string | null>(null);
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);

  React.useEffect(() => {
    const handler = (event: Event) => {
      const detail = (
        event as CustomEvent<{ service?: string; tab?: "cal" | "brief" }>
      ).detail;
      if (detail?.service) setInterest(detail.service);
      if (detail?.tab) setActiveTab(detail.tab);
    };
    window.addEventListener("duriomind:select-service", handler);
    return () =>
      window.removeEventListener("duriomind:select-service", handler);
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    setSubmitting(true);
    setErrorMsg(null);
    setSubmittedRef(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          company: formData.get("company"),
          region: formData.get("region"),
          interest,
          currentStack: formData.get("currentStack"),
          note: formData.get("note"),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data?.ok) {
        setErrorMsg(
          data?.error ||
            "Could not send your enquiry. Please message us on WhatsApp."
        );
      } else {
        setSubmittedRef(data.referenceId || "LOGGED");
        form.reset();
      }
    } catch {
      setErrorMsg(
        "Network error while sending enquiry. Please try WhatsApp or email."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="w-full bg-[#FFFFFF] scroll-mt-16" id="contact">
      <div className="site-frame px-4 sm:px-8 lg:px-12 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 p-6 sm:p-8 lg:p-12 rounded-2xl bg-[#F4F7FA]/85 border border-[#071B2B]/12 shadow-xs">
          {/* Left: Context & Direct Channels */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#071B2B] text-[#FFFFFF] font-label-caption text-xs uppercase tracking-wider mb-6">
                <span className="w-2 h-2 rounded-full bg-[#6594AA]" />
                FINAL STEP // DISCOVERY &amp; CAL.COM
              </div>

              <h2 className="font-heading-section text-heading-section text-[#071B2B] tracking-tight mb-4">
                Let&apos;s build an AI system around your business.
              </h2>

              <p className="font-body-lg text-base text-[#071B2B]/80 mb-4 leading-relaxed">
                Pick an appointment time directly via Cal.com or send your
                project brief. We&apos;ll help map the right solution,
                integrations and implementation plan.
              </p>

              <p className="font-label-caption text-xs uppercase tracking-wider text-[#19446A] font-semibold mb-8">
                Start with a business challenge. We&apos;ll help define the
                technology.
              </p>
            </div>

            <div className="border-t border-[#071B2B]/15 pt-6 mt-6 space-y-3">
              <span className="font-label-caption text-xs uppercase tracking-wider font-bold block text-[#071B2B]">
                Direct Contact
              </span>

              <div className="flex flex-col gap-2">
                <a
                  href={`mailto:${siteConfig.directEmail}`}
                  className="group inline-flex items-center gap-2.5 text-sm sm:text-base font-semibold text-[#071B2B] hover:text-[#11503F] transition-colors"
                >
                  <span className="w-7 h-7 rounded-md bg-[#6594AA]/20 border border-[#19446A]/20 flex items-center justify-center shrink-0 text-[#19446A] group-hover:bg-[#11503F] group-hover:border-[#11503F] group-hover:text-[#FFFFFF] transition-colors">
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
                      aria-hidden="true"
                    >
                      <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                    </svg>
                  </span>
                  <span>{siteConfig.directEmail}</span>
                </a>

                <a
                  href={siteConfig.phoneHref}
                  className="group inline-flex items-center gap-2.5 text-sm sm:text-base font-semibold text-[#071B2B] hover:text-[#11503F] transition-colors"
                >
                  <span className="w-7 h-7 rounded-md bg-[#6594AA]/20 border border-[#19446A]/20 flex items-center justify-center shrink-0 text-[#19446A] group-hover:bg-[#11503F] group-hover:border-[#11503F] group-hover:text-[#FFFFFF] transition-colors">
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
                      aria-hidden="true"
                    >
                      <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
                    </svg>
                  </span>
                  <span>{siteConfig.phoneDisplay}</span>
                </a>
              </div>

              <a
                href={siteConfig.whatsappChatHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-4 h-11 rounded-lg bg-[#FFFFFF] border border-[#071B2B]/15 text-xs font-semibold text-[#071B2B] hover:bg-[#11503F] hover:text-[#FFFFFF] hover:border-[#11503F] transition-colors shadow-xs"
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
                <span>Chat on WhatsApp ({siteConfig.phoneDisplay})</span>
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
                  className="shrink-0 transition-transform duration-180 group-hover:translate-x-0.5"
                  aria-hidden="true"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>

          {/* Right: Dual-Mode Scheduler (Cal.com) & Project Brief */}
          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#071B2B]/12 rounded-xl p-6 lg:p-8">
            <div
              className="grid grid-cols-2 gap-1.5 sm:gap-2 p-1.5 rounded-xl bg-[#F4F7FA] border border-[#071B2B]/10 mb-6"
              role="tablist"
              aria-label="Booking options"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "cal"}
                onClick={() => setActiveTab("cal")}
                className={`min-h-11 px-2.5 sm:px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  activeTab === "cal"
                    ? "bg-[#071B2B] text-[#FFFFFF] shadow-xs"
                    : "text-[#071B2B]/80 hover:text-[#11503F]"
                }`}
              >
                Book Call<span className="hidden sm:inline"> (Cal.com)</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "brief"}
                onClick={() => setActiveTab("brief")}
                className={`min-h-11 px-2.5 sm:px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  activeTab === "brief"
                    ? "bg-[#071B2B] text-[#FFFFFF] shadow-xs"
                    : "text-[#071B2B]/80 hover:text-[#11503F]"
                }`}
              >
                Send Project Brief
              </button>
            </div>

            {activeTab === "cal" ? (
              <CalBookingWidget />
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-name"
                      className="font-label-caption text-xs uppercase tracking-wider font-semibold text-[#071B2B]"
                    >
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      placeholder="Alex Mercer"
                      className="h-11 px-4 rounded-lg bg-[#FFFFFF] border border-[#071B2B]/20 text-[#071B2B] font-body-md focus:outline-none focus:border-[#19446A] focus:ring-2 focus:ring-[#6594AA]/35"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-email"
                      className="font-label-caption text-xs uppercase tracking-wider font-semibold text-[#071B2B]"
                    >
                      Work email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      placeholder="alex@company.com"
                      className="h-11 px-4 rounded-lg bg-[#FFFFFF] border border-[#071B2B]/20 text-[#071B2B] font-body-md focus:outline-none focus:border-[#19446A] focus:ring-2 focus:ring-[#6594AA]/35"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-company"
                      className="font-label-caption text-xs uppercase tracking-wider font-semibold text-[#071B2B]"
                    >
                      Company name
                    </label>
                    <input
                      id="contact-company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      placeholder="Acme Operations"
                      className="h-11 px-4 rounded-lg bg-[#FFFFFF] border border-[#071B2B]/20 text-[#071B2B] font-body-md focus:outline-none focus:border-[#19446A] focus:ring-2 focus:ring-[#6594AA]/35"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-region"
                      className="font-label-caption text-xs uppercase tracking-wider font-semibold text-[#071B2B]"
                    >
                      Primary region
                    </label>
                    <select
                      id="contact-region"
                      name="region"
                      defaultValue="India"
                      className="h-11 px-4 rounded-lg bg-[#FFFFFF] border border-[#071B2B]/20 text-[#071B2B] font-body-md focus:outline-none focus:border-[#19446A] focus:ring-2 focus:ring-[#6594AA]/35 cursor-pointer"
                    >
                      <option value="India">India (IST)</option>
                      <option value="Australia">Australia (AEST/AWST)</option>
                      <option value="Other">Other Region</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-interest"
                      className="font-label-caption text-xs uppercase tracking-wider font-semibold text-[#071B2B]"
                    >
                      What would you like to build?
                    </label>
                    <select
                      id="contact-interest"
                      name="interest"
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="h-11 px-4 rounded-lg bg-[#FFFFFF] border border-[#071B2B]/20 text-[#071B2B] font-body-md focus:outline-none focus:border-[#19446A] focus:ring-2 focus:ring-[#6594AA]/35 cursor-pointer"
                    >
                      <option value="voice">Custom AI Voice Agent</option>
                      <option value="chat">Custom AI Chat Agent</option>
                      <option value="system">
                        Connected AI Business System
                      </option>
                      <option value="enterprise">
                        Enterprise AI System / Custom Proposal
                      </option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-stack"
                      className="font-label-caption text-xs uppercase tracking-wider font-semibold text-[#071B2B]"
                    >
                      Current CRM / tools
                    </label>
                    <input
                      id="contact-stack"
                      name="currentStack"
                      type="text"
                      placeholder="Zoho, HubSpot, ServiceM8"
                      className="h-11 px-4 rounded-lg bg-[#FFFFFF] border border-[#071B2B]/20 text-[#071B2B] font-body-md focus:outline-none focus:border-[#19446A] focus:ring-2 focus:ring-[#6594AA]/35"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-note"
                    className="font-label-caption text-xs uppercase tracking-wider font-semibold text-[#071B2B]"
                  >
                    Tell us about your project
                  </label>
                  <textarea
                    id="contact-note"
                    name="note"
                    rows={3}
                    required
                    placeholder="Share how your business operates, channels/CRMs involved, and what you want to automate..."
                    className="p-4 rounded-lg bg-[#FFFFFF] border border-[#071B2B]/20 text-[#071B2B] font-body-md focus:outline-none focus:border-[#19446A] focus:ring-2 focus:ring-[#6594AA]/35 resize-none"
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="h-12 px-7 rounded-lg bg-[#19446A] text-[#FFFFFF] border border-[#19446A] font-label-btn text-label-btn hover:bg-[#11503F] hover:border-[#11503F] hover:text-[#FFFFFF] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75 shadow-sm whitespace-nowrap"
                  >
                    <span>
                      {submitting ? "Dispatching..." : "Send Project Brief"}
                    </span>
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
                      className="shrink-0"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </button>

                  {submittedRef && (
                    <div className="text-xs font-label-caption uppercase tracking-wider font-semibold text-[#071B2B] bg-[#6594AA]/20 border border-[#19446A]/30 px-3 py-2 rounded-lg">
                      ENQUIRY {submittedRef} · WE WILL REPLY WITHIN 1 BUSINESS DAY
                    </div>
                  )}

                  {errorMsg && (
                    <div className="text-xs font-medium text-[#ba1a1a] bg-[#ffdad6] border border-[#ba1a1a]/30 px-3 py-2 rounded-lg">
                      {errorMsg}
                    </div>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
