const integrationGroups = [
  {
    category: "CRMS & SALES PIPELINES",
    summary: "Two-way lead capture, qualification notes, and stage updates.",
    tools: ["HubSpot", "Zoho CRM", "LeadSquared", "Salesforce", "Pipedrive"],
  },
  {
    category: "CALENDARS & BOOKING",
    summary: "Live availability checks, slot booking, and rescheduling.",
    tools: ["Cal.com", "Google Calendar", "Microsoft Outlook", "Calendly"],
  },
  {
    category: "MESSAGING & VOICE CHANNELS",
    summary: "Official omnichannel customer communication and telephony.",
    tools: [
      "WhatsApp Cloud API",
      "Inbound / Outbound Voice",
      "Website Chat",
      "Instagram & Messenger",
    ],
  },
  {
    category: "OPERATIONS & INDUSTRY TOOLS",
    summary: "Job scheduling, property enquiries, and internal team alerts.",
    tools: ["ServiceM8", "simPRO", "PropertyMe", "Console Cloud", "Slack"],
  },
  {
    category: "APIS, WEBHOOKS & DATABASES",
    summary: "Custom middleware, dashboards, and dedicated AI infrastructure.",
    tools: ["REST & GraphQL APIs", "Webhooks", "PostgreSQL", "Custom ERP"],
  },
];

export function TechnologyIntegrationsSection() {
  return (
    <section
      id="integrations"
      className="w-full bg-[#FFFFFF] scroll-mt-16"
      aria-labelledby="integrations-heading"
    >
      <div className="site-frame px-4 sm:px-8 lg:px-12 py-16 lg:py-24">
        <div className="max-w-2xl mx-auto text-center mb-12 lg:mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#6594AA]/15 border border-[#19446A]/20 font-label-caption text-[11px] uppercase tracking-widest text-[#19446A] mb-3 font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#19446A]" />
            08 · TECHNOLOGY INTEGRATIONS
          </span>
          <h2
            id="integrations-heading"
            className="font-heading-section text-heading-section text-[#071B2B] tracking-tight mb-3"
          >
            CRMs, calendars, APIs, messaging and business software.
          </h2>
          <p className="font-body-lg text-body-lg text-[#071B2B]/80">
            We connect AI agents directly to the software your team already uses
            so enquiries, bookings, and updates stay synchronized in one place.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {integrationGroups.map((group, idx) => (
            <div
              key={group.category}
              className={`p-6 rounded-2xl border border-[#071B2B]/12 bg-[#F4F7FA]/85 flex flex-col justify-between hover:border-[#11503F] transition-colors ${
                idx === 4 ? "md:col-span-2 lg:col-span-2" : ""
              }`}
            >
              <div>
                <div className="font-label-caption text-[11px] uppercase tracking-wider font-bold text-[#19446A] mb-2">
                  {group.category}
                </div>
                <p className="font-body-md text-sm text-[#071B2B]/80 mb-4 leading-relaxed">
                  {group.summary}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 pt-4 border-t border-[#071B2B]/10">
                {group.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-3 py-1.5 rounded-lg bg-[#FFFFFF] border border-[#071B2B]/12 text-xs font-semibold text-[#071B2B]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
