const challenges = [
  {
    code: "01 · REPETITIVE COMMUNICATION",
    title: "Repetitive Customer Questions",
    description:
      "Your team spends hours answering the same pricing, availability and service enquiries every day.",
    resolution: "Solved with instant, business-accurate AI replies",
    icon: (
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
        aria-hidden="true"
      >
        <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
        <rect x="2" y="4" width="20" height="16" rx="2" />
      </svg>
    ),
  },
  {
    code: "02 · SLOW RESPONSE TIMES",
    title: "Missed Leads & Follow-Ups",
    description:
      "After-hours calls and delayed replies cause warm prospects to move on before your team responds.",
    resolution: "Solved with 24/7 qualification & slot booking",
    icon: (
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
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
  {
    code: "03 · FRAGMENTED STACK",
    title: "Disconnected Tools & Data",
    description:
      "WhatsApp, phone calls, CRM records and booking calendars sit in silos instead of updating automatically.",
    resolution: "Solved with connected channels & CRM sync",
    icon: (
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
        aria-hidden="true"
      >
        <rect width="7" height="7" x="3" y="3" rx="1" />
        <rect width="7" height="7" x="14" y="3" rx="1" />
        <rect width="7" height="7" x="14" y="14" rx="1" />
        <rect width="7" height="7" x="3" y="14" rx="1" />
      </svg>
    ),
  },
  {
    code: "04 · MANUAL ADMIN",
    title: "Repetitive Manual Operations",
    description:
      "Staff spend productive hours copying customer details, scheduling appointments and sending status updates by hand.",
    resolution: "Solved with end-to-end approved workflows",
    icon: (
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
        aria-hidden="true"
      >
        <path d="m17 2 4 4-4 4" />
        <path d="M3 11v-1a4 4 0 0 1 4-4h14" />
        <path d="m7 22-4-4 4-4" />
        <path d="M21 13v1a4 4 0 0 1-4 4H3" />
      </svg>
    ),
  },
];

export function ChallengeSection() {
  return (
    <section className="w-full bg-[#F4F7FA] scroll-mt-16" id="challenge">
      <div className="site-frame px-4 sm:px-8 lg:px-12 py-16 lg:py-24">
        <div className="max-w-2xl mx-auto text-center mb-12 lg:mb-14">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#6594AA]/15 border border-[#19446A]/20 font-label-caption text-[11px] uppercase tracking-widest text-[#19446A] mb-3 font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#19446A]" />
            THE CHALLENGE
          </span>
          <h2 className="font-heading-section text-heading-section text-[#071B2B] tracking-tight mb-3">
            Your business doesn&apos;t need another tool. It needs systems that
            work together.
          </h2>
          <p className="font-body-lg text-body-lg text-[#071B2B]/80">
            Disconnected software and manual follow-ups slow down response
            times. We connect your customer channels, CRM and daily operations
            around one workflow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
          {challenges.map((item) => (
            <div
              key={item.code}
              className="group p-6 sm:p-8 rounded-2xl bg-[#FFFFFF] border border-[#071B2B]/12 flex flex-col justify-between shadow-xs hover:border-[#11503F] transition-colors duration-200"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-label-caption text-[11px] uppercase tracking-wider font-bold text-[#19446A] group-hover:text-[#11503F] transition-colors">
                    {item.code}
                  </span>
                  <span className="w-8 h-8 rounded-lg bg-[#071B2B] border border-[#19446A] flex items-center justify-center text-[#FFFFFF] group-hover:bg-[#11503F] group-hover:border-[#11503F] transition-colors">
                    {item.icon}
                  </span>
                </div>
                <h3 className="font-heading-card text-xl font-semibold text-[#071B2B] mb-2">
                  {item.title}
                </h3>
                <p className="font-body-md text-sm text-[#071B2B]/80 leading-relaxed mb-5">
                  {item.description}
                </p>
              </div>
              <div className="pt-3.5 border-t border-[#071B2B]/10 flex items-center gap-2 text-xs font-medium text-[#071B2B]">
                <span className="w-2 h-2 rounded-full bg-[#19446A] ring-2 ring-[#6594AA]/30 shrink-0" />
                <span>{item.resolution}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
