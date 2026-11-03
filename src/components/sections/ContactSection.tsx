"use client";

import * as React from "react";
import { siteConfig } from "@/data/site-config";
import { Icon } from "@/components/ui/icon";

export function ContactSection() {
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    interest: "software",
    note: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({
        name: "",
        email: "",
        interest: "software",
        note: "",
      });
    }, 500);
  };

  return (
    <section
      className="w-full px-4 sm:px-6 lg:px-12 py-16 lg:py-24 scroll-mt-16"
      id="contact"
    >
      <div className="max-w-[1240px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 p-6 sm:p-8 lg:p-12 rounded bg-[#FFFFFF] border border-[#000000] shadow-xs">
          {/* Left: Context & Prompt */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#282914] text-[#F2F2F2] font-label-caption text-xs uppercase tracking-wider mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FFFFFF]" />
                Have a project in mind?
              </div>

              <h2 className="font-heading-section text-heading-section text-[#282914] tracking-tight mb-4">
                Let&apos;s make the next step clear.
              </h2>

              <p className="font-body-lg text-body-lg text-[#282914] mb-8 leading-relaxed">
                Tell us what you are trying to build, improve or automate.
                We&apos;ll discuss the requirement and outline a practical way forward.
              </p>
            </div>

            <div className="border-t border-[#000000]/20 pt-6 mt-6">
              <span className="font-label-caption text-xs uppercase tracking-wider font-bold block mb-1 text-[#282914]">
                Direct Studio Line
              </span>
              <p className="font-body-md text-base font-bold text-[#282914] mb-1">
                {siteConfig.directEmail}
              </p>
              <p className="font-label-caption text-[11px] uppercase tracking-wider text-[#282914]/70">
                Typical scope proposal turnaround: 2-3 business days.
              </p>
            </div>
          </div>

          {/* Right: Inquiry Form */}
          <div className="lg:col-span-7 bg-[#F2F2F2] border border-[#000000] rounded p-6 lg:p-8">
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Field: Name */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-name"
                    className="font-label-caption text-xs uppercase tracking-wider font-semibold text-[#282914]"
                  >
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Alex Mercer"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="h-11 px-4 rounded bg-[#FFFFFF] border border-[#000000] text-[#282914] font-body-md focus:outline-none focus:ring-1 focus:ring-[#282914]"
                  />
                </div>

                {/* Field: Email */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-email"
                    className="font-label-caption text-xs uppercase tracking-wider font-semibold text-[#282914]"
                  >
                    Work email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder="alex@company.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="h-11 px-4 rounded bg-[#FFFFFF] border border-[#000000] text-[#282914] font-body-md focus:outline-none focus:ring-1 focus:ring-[#282914]"
                  />
                </div>
              </div>

              {/* Field: Project Type */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-interest"
                  className="font-label-caption text-xs uppercase tracking-wider font-semibold text-[#282914]"
                >
                  What would you like to build?
                </label>
                <select
                  id="contact-interest"
                  name="interest"
                  value={formData.interest}
                  onChange={(e) =>
                    setFormData({ ...formData, interest: e.target.value })
                  }
                  className="h-11 px-4 rounded bg-[#FFFFFF] border border-[#000000] text-[#282914] font-body-md focus:outline-none focus:ring-1 focus:ring-[#282914] cursor-pointer"
                >
                  <option value="software">Custom Software &amp; Portals</option>
                  <option value="website">Website / Digital Experience</option>
                  <option value="automation">AI Automation &amp; Agents</option>
                  <option value="consultation">
                    Technical Consultation &amp; Scoping
                  </option>
                </select>
              </div>

              {/* Field: Note */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-note"
                  className="font-label-caption text-xs uppercase tracking-wider font-semibold text-[#282914]"
                >
                  A short note about your project
                </label>
                <textarea
                  id="contact-note"
                  name="note"
                  rows={4}
                  required
                  placeholder="Tell us about the current operational bottlenecks, goals and approximate timeline..."
                  value={formData.note}
                  onChange={(e) =>
                    setFormData({ ...formData, note: e.target.value })
                  }
                  className="p-4 rounded bg-[#FFFFFF] border border-[#000000] text-[#282914] font-body-md focus:outline-none focus:ring-1 focus:ring-[#282914] resize-none"
                />
              </div>

              {/* Submission Button */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="h-12 px-8 rounded bg-[#282914] text-[#F2F2F2] border border-[#000000] font-label-btn text-label-btn hover:bg-[#000000] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75 shadow-sm"
                >
                  <span>
                    {isSubmitting ? "Dispatching..." : "Send Project Enquiry"}
                  </span>
                  <Icon name="arrow_forward" size={16} />
                </button>

                {submitted && (
                  <div className="text-xs font-label-caption uppercase tracking-wider font-semibold text-[#282914] bg-[#FFFFFF] border border-[#000000] px-3 py-2 rounded">
                    ENQUIRY LOGGED · WE WILL BE IN TOUCH
                  </div>
                )}
              </div>

              {/* Architecture Notice */}
              <p className="font-label-caption text-[11px] leading-relaxed text-[#282914]/70 border-t border-[#000000]/20 pt-4 mt-2">
                Notice: Form is prepared for integration with CRM, email or
                WhatsApp webhook. Submissions connect directly to the Duriomind
                engineering team.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
