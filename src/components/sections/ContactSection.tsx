"use client";

import * as React from "react";
import { siteConfig } from "@/data/site-config";

export function ContactSection() {
  const [submitting, setSubmitting] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      form.reset();
    }, 500);
  };

  return (
    <section className="w-full bg-[#FFFFFF] scroll-mt-16" id="contact">
      <div className="site-frame px-4 sm:px-8 lg:px-12 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 p-6 sm:p-8 lg:p-12 rounded-2xl bg-[#F4F7FA]/85 border border-[#071B2B]/12 shadow-xs">
          {/* Left: Context & Prompt */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#071B2B] text-[#FFFFFF] font-label-caption text-xs uppercase tracking-wider mb-6">
                <span className="w-2 h-2 rounded-full bg-[#6594AA]" />
                FINAL STEP // DISCOVERY
              </div>

              <h2 className="font-heading-section text-heading-section text-[#071B2B] tracking-tight mb-4">
                Let&apos;s build an AI system around your business.
              </h2>

              <p className="font-body-lg text-base text-[#071B2B]/80 mb-4 leading-relaxed">
                Tell us how your business operates, what your team spends time
                on and where intelligent automation could make a difference.
                We&apos;ll help you identify the right solution, integrations
                and implementation approach.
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
                href={siteConfig.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-4 h-10 rounded-lg bg-[#FFFFFF] border border-[#071B2B]/15 text-xs font-semibold text-[#071B2B] hover:bg-[#11503F] hover:text-[#FFFFFF] hover:border-[#11503F] transition-colors shadow-xs"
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
                <span>Chat on WhatsApp</span>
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

          {/* Right: Inquiry Form */}
          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#071B2B]/12 rounded-xl p-6 lg:p-8">
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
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
                    required
                    placeholder="alex@company.com"
                    className="h-11 px-4 rounded-lg bg-[#FFFFFF] border border-[#071B2B]/20 text-[#071B2B] font-body-md focus:outline-none focus:border-[#19446A] focus:ring-2 focus:ring-[#6594AA]/35"
                  />
                </div>
              </div>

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
                  defaultValue="voice"
                  className="h-11 px-4 rounded-lg bg-[#FFFFFF] border border-[#071B2B]/20 text-[#071B2B] font-body-md focus:outline-none focus:border-[#19446A] focus:ring-2 focus:ring-[#6594AA]/35 cursor-pointer"
                >
                  <option value="voice">Custom AI Voice Agent</option>
                  <option value="chat">Custom AI Chat Agent</option>
                  <option value="system">Connected AI Business System</option>
                  <option value="enterprise">
                    Enterprise AI System / Custom Proposal
                  </option>
                </select>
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
                  rows={4}
                  required
                  placeholder="Share how your business operates, channels/CRMs involved, and what you want to automate..."
                  className="p-4 rounded-lg bg-[#FFFFFF] border border-[#071B2B]/20 text-[#071B2B] font-body-md focus:outline-none focus:border-[#19446A] focus:ring-2 focus:ring-[#6594AA]/35 resize-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="h-12 px-8 rounded-lg bg-[#19446A] text-[#FFFFFF] border border-[#19446A] font-label-btn text-label-btn hover:bg-[#11503F] hover:border-[#11503F] hover:text-[#FFFFFF] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75 shadow-sm"
                >
                  <span>
                    {submitting ? "Dispatching..." : "Book a Discovery Call"}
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

                {submitted && (
                  <div className="text-xs font-label-caption uppercase tracking-wider font-semibold text-[#071B2B] bg-[#6594AA]/20 border border-[#19446A]/30 px-3 py-2 rounded-lg">
                    ENQUIRY LOGGED · WE WILL BE IN TOUCH
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
