"use client";

import * as React from "react";
import { siteConfig } from "@/data/site-config";

declare global {
  interface Window {
    Cal?: {
      (...args: unknown[]): void;
      loaded?: boolean;
      ns?: Record<string, (...args: unknown[]) => void>;
      q?: unknown[];
    };
  }
}

interface SlotItem {
  time: string;
}

const emptySubscribe = () => () => {};

function getBrowserTimeZone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || "Asia/Kolkata";
  } catch {
    return "Asia/Kolkata";
  }
}

export function CalBookingWidget() {
  const calLink = siteConfig.calcom.calLink.trim();
  const calOrigin = siteConfig.calcom.calOrigin.trim() || "https://app.cal.com";
  const [apiConfigured, setApiConfigured] = React.useState<boolean | null>(null);
  const [slotsByDate, setSlotsByDate] = React.useState<Record<string, SlotItem[]>>({});
  const [selectedSlot, setSelectedSlot] = React.useState<string>("");
  const timeZone = React.useSyncExternalStore(
    emptySubscribe,
    getBrowserTimeZone,
    () => "Asia/Kolkata"
  );
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [notes, setNotes] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);
  const [bookedMsg, setBookedMsg] = React.useState<string | null>(null);
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);

  // Load Cal.com inline embed script if NEXT_PUBLIC_CAL_LINK is configured
  React.useEffect(() => {
    if (!calLink) return;

    const existing = window.Cal;
    if (!existing) {
      const script = document.createElement("script");
      script.src = `${calOrigin}/embed/embed.js`;
      script.async = true;
      document.head.appendChild(script);
    }

    const calFn: NonNullable<Window["Cal"]> =
      window.Cal ||
      function (...args: unknown[]) {
        calFn.q = calFn.q || [];
        calFn.q.push(args);
      };
    window.Cal = calFn;

    calFn("init", "duriomind-discovery", { origin: calOrigin });
    calFn("inline", {
      elementOrSelector: "#duriomind-cal-inline",
      calLink,
      layout: "month_view",
    });
    calFn("ui", {
      theme: "light",
      styles: { branding: { brandColor: "#11503F" } },
      hideEventTypeDetails: false,
      layout: "month_view",
    });
  }, [calLink, calOrigin]);

  // Otherwise check if server-side Cal.com API v2 (/api/cal) is configured
  React.useEffect(() => {
    if (calLink) return;
    let active = true;
    fetch(`/api/cal?timeZone=${encodeURIComponent(timeZone)}`)
      .then((r) => r.json())
      .then((res) => {
        if (!active) return;
        if (res?.configured && res?.data?.data) {
          setApiConfigured(true);
          setSlotsByDate(res.data.data);
        } else {
          setApiConfigured(false);
        }
      })
      .catch(() => {
        if (active) setApiConfigured(false);
      });
    return () => {
      active = false;
    };
  }, [calLink, timeZone]);

  const handleApiBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSlot) return;
    setSubmitting(true);
    setErrorMsg(null);
    try {
      const endpoint = apiConfigured ? "/api/cal" : "/api/contact";
      const payload = apiConfigured
        ? { start: selectedSlot, name, email, timeZone, notes }
        : {
            name,
            email,
            interest: "discovery-call",
            preferredSlot: `${selectedSlot} (${timeZone})`,
            note: notes || `Discovery call requested for ${selectedSlot} (${timeZone})`,
          };
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data?.ok) {
        setErrorMsg(data?.error || "Could not schedule slot. Please try WhatsApp or email.");
      } else {
        setBookedMsg(
          apiConfigured
            ? "Appointment confirmed via Cal.com. Check your email for the calendar invite."
            : `Discovery slot requested (${data.referenceId}). We will confirm by email shortly.`
        );
        setName("");
        setEmail("");
        setNotes("");
      }
    } catch {
      setErrorMsg("Network error. Please retry or message us on WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  };

  if (calLink) {
    return (
      <div className="space-y-4">
        <div
          id="duriomind-cal-inline"
          className="w-full min-h-[520px] rounded-xl border border-[#071B2B]/10 bg-[#FFFFFF] overflow-auto"
        />
        <div className="flex items-center justify-between text-xs text-[#071B2B]/70">
          <span>Powered by Cal.com scheduling</span>
          <a
            href={`https://cal.com/${calLink}`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#19446A] hover:text-[#11503F] underline"
          >
            Open Cal.com page directly →
          </a>
        </div>
      </div>
    );
  }

  const dateKeys = Object.keys(slotsByDate).slice(0, 4);
  const fallbackWindows = [
    "Tomorrow · 11 AM IST / 3:30 PM AEST",
    "Tomorrow · 4 PM IST / 8:30 PM AEST",
    "In 2 Days · 10:30 AM IST / 3 PM AEST",
    "In 2 Days · 2:30 PM IST / 7 PM AEST",
  ];

  return (
    <form onSubmit={handleApiBooking} className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#071B2B]/10">
        <div>
          <div className="text-sm font-bold text-[#071B2B]">
            20-Minute Technical Discovery Call
          </div>
          <div className="text-xs text-[#071B2B]/70">
            Timezone: <span className="font-mono font-semibold">{timeZone}</span>
          </div>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-[#11503F]/10 border border-[#11503F]/25 font-label-caption text-[10px] font-bold text-[#11503F] uppercase">
          Cal.com Ready
        </span>
      </div>

      {apiConfigured && dateKeys.length > 0 ? (
        <div className="space-y-3">
          {dateKeys.map((day) => (
            <div key={day}>
              <div className="font-label-caption text-[10px] uppercase tracking-wider font-bold text-[#19446A] mb-1.5">
                {day}
              </div>
              <div className="flex flex-wrap gap-2">
                {(slotsByDate[day] || []).slice(0, 4).map((slot) => {
                  const active = selectedSlot === slot.time;
                  const formatted = new Date(slot.time).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  });
                  return (
                    <button
                      key={slot.time}
                      type="button"
                      onClick={() => setSelectedSlot(slot.time)}
                      className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                        active
                          ? "bg-[#11503F] text-[#FFFFFF] border-[#11503F]"
                          : "bg-[#F4F7FA] text-[#071B2B] border-[#071B2B]/15 hover:border-[#11503F]"
                      }`}
                    >
                      {formatted}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div>
          <span
            id="cal-slot-group-label"
            className="font-label-caption text-xs uppercase tracking-wider font-semibold text-[#071B2B] block mb-2"
          >
            Select a preferred time window
          </span>
          <div
            className="grid grid-cols-1 sm:grid-cols-2 gap-2"
            role="group"
            aria-labelledby="cal-slot-group-label"
          >
            {fallbackWindows.map((win) => {
              const active = selectedSlot === win;
              return (
                <button
                  key={win}
                  type="button"
                  onClick={() => setSelectedSlot(win)}
                  className={`px-3 py-2.5 rounded-lg text-left text-xs font-semibold border transition-colors cursor-pointer ${
                    active
                      ? "bg-[#11503F] text-[#FFFFFF] border-[#11503F]"
                      : "bg-[#F4F7FA] text-[#071B2B] border-[#071B2B]/15 hover:border-[#11503F]"
                  }`}
                >
                  {win}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="cal-booking-name"
            className="font-label-caption text-xs uppercase tracking-wider font-semibold text-[#071B2B]"
          >
            Your name
          </label>
          <input
            id="cal-booking-name"
            type="text"
            name="booking-name"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Mercer"
            className="h-11 px-4 rounded-lg bg-[#FFFFFF] border border-[#071B2B]/20 text-sm text-[#071B2B] focus:outline-none focus:border-[#19446A] focus:ring-2 focus:ring-[#6594AA]/35"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="cal-booking-email"
            className="font-label-caption text-xs uppercase tracking-wider font-semibold text-[#071B2B]"
          >
            Work email
          </label>
          <input
            id="cal-booking-email"
            type="email"
            name="booking-email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="alex@company.com"
            className="h-11 px-4 rounded-lg bg-[#FFFFFF] border border-[#071B2B]/20 text-sm text-[#071B2B] focus:outline-none focus:border-[#19446A] focus:ring-2 focus:ring-[#6594AA]/35"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="cal-booking-notes"
          className="font-label-caption text-xs uppercase tracking-wider font-semibold text-[#071B2B]"
        >
          Current CRM / channel
        </label>
        <input
          id="cal-booking-notes"
          type="text"
          name="booking-notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="e.g. WhatsApp + Zoho"
          className="h-11 px-4 rounded-lg bg-[#FFFFFF] border border-[#071B2B]/20 text-sm text-[#071B2B] focus:outline-none focus:border-[#19446A] focus:ring-2 focus:ring-[#6594AA]/35"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <button
          type="submit"
          disabled={submitting || !selectedSlot}
          className="h-11 px-6 rounded-lg bg-[#19446A] text-[#FFFFFF] border border-[#19446A] font-label-btn text-sm font-semibold hover:bg-[#11503F] hover:border-[#11503F] transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap"
        >
          {submitting ? "Booking..." : "Confirm Discovery Slot"}
        </button>
        <a
          href={siteConfig.whatsappChatHref}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-semibold text-[#11503F] hover:underline"
        >
          Or book instantly on WhatsApp →
        </a>
      </div>

      {bookedMsg && (
        <div className="text-xs font-medium text-[#071B2B] bg-[#6594AA]/20 border border-[#19446A]/30 px-3.5 py-2.5 rounded-lg">
          {bookedMsg}
        </div>
      )}
      {errorMsg && (
        <div className="text-xs font-medium text-[#ba1a1a] bg-[#ffdad6] border border-[#ba1a1a]/30 px-3.5 py-2.5 rounded-lg">
          {errorMsg}
        </div>
      )}
    </form>
  );
}
