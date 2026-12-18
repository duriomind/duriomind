const controlPillars = [
  {
    code: "01 · HUMAN HANDOFF",
    title: "Instant escalation to your team",
    description:
      "Clear confidence and policy thresholds ensure urgent, sensitive, or out-of-scope enquiries hand over to a human staff member with the full conversation summary.",
    tag: "Escalation Rules",
  },
  {
    code: "02 · APPROVED ACTIONS",
    title: "Scoped permissions, never guesswork",
    description:
      "Every agent operates inside explicit tool boundaries—checking calendar availability, qualifying enquiries, or updating CRM fields only when business rules allow.",
    tag: "Role-Scoped APIs",
  },
  {
    code: "03 · VERIFIED KNOWLEDGE",
    title: "Grounded in your approved rules",
    description:
      "Agents answer strictly from your documented services, pricing ranges, and operating policies—refusing unsupported claims rather than inventing answers.",
    tag: "Policy Grounded",
  },
  {
    code: "04 · DAILY MONITORING",
    title: "Observability and clean ownership",
    description:
      "We monitor conversation logs, API health, and latency daily under fixed maintenance, while you retain direct billing and ownership over your provider accounts.",
    tag: "Direct Account Control",
  },
];

export function TrustControlSection() {
  return (
    <section
      id="trust"
      className="w-full bg-[#F4F7FA] scroll-mt-16"
      aria-labelledby="trust-heading"
    >
      <div className="site-frame px-4 sm:px-8 lg:px-12 py-16 lg:py-24">
        <div className="max-w-2xl mx-auto text-center mb-12 lg:mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#6594AA]/15 border border-[#19446A]/20 font-label-caption text-[11px] uppercase tracking-widest text-[#19446A] mb-3 font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#19446A]" />
            07 · TRUST AND CONTROL
          </span>
          <h2
            id="trust-heading"
            className="font-heading-section text-heading-section text-[#071B2B] tracking-tight mb-3"
          >
            Human handoff, approved actions, knowledge and monitoring.
          </h2>
          <p className="font-body-lg text-body-lg text-[#071B2B]/80">
            Production AI systems need predictable guardrails. Every deployment
            is engineered with strict escalation rules, audited knowledge, and
            transparent operational monitoring.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
          {controlPillars.map((item) => (
            <div
              key={item.code}
              className="group p-6 sm:p-8 rounded-2xl bg-[#FFFFFF] border border-[#071B2B]/12 flex flex-col justify-between shadow-xs hover:border-[#11503F] transition-colors duration-200"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-label-caption text-[11px] uppercase tracking-wider font-bold text-[#19446A] group-hover:text-[#11503F] transition-colors">
                    {item.code}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#F4F7FA] border border-[#071B2B]/12 font-label-caption text-[10px] font-semibold text-[#071B2B]">
                    {item.tag}
                  </span>
                </div>
                <h3 className="font-heading-card text-xl font-semibold text-[#071B2B] mb-2">
                  {item.title}
                </h3>
                <p className="font-body-md text-sm text-[#071B2B]/80 leading-relaxed">
                  {item.description}
                </p>
              </div>
              <div className="mt-5 pt-3.5 border-t border-[#071B2B]/10 flex items-center gap-2 text-xs font-medium text-[#071B2B]">
                <span className="w-2 h-2 rounded-full bg-[#11503F] shrink-0" />
                <span>Verified before launch &amp; monitored continuously</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
