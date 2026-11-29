export interface PricingTier {
  title: string;
  price: string;
  currency: string;
  summary: string;
  description: string;
  featured?: boolean;
  badge?: string;
  features: string[];
}

export const pricingTiers: PricingTier[] = [
  {
    title: "Custom AI Chat Agent",
    price: "$2,000",
    currency: "USD",
    summary: "Implementation from $2,000 · Managed operation from $400/month",
    description:
      "Business-aware chat automation across your website or supported messaging channels.",
    features: [
      "Business-specific AI agent.",
      "Knowledge-base configuration.",
      "Agreed messaging or website integration.",
      "Customer enquiry handling & human handoff configuration.",
      "Monitoring and agreed maintenance.",
    ],
  },
  {
    title: "Custom AI Voice Agent",
    price: "$2,750",
    currency: "USD",
    summary: "Implementation from $2,750 · Managed operation from $550/month",
    description:
      "Dedicated voice AI for inbound calls, lead qualification and call routing.",
    featured: true,
    badge: "MOST POPULAR",
    features: [
      "Custom AI voice agent.",
      "Business knowledge and call instructions.",
      "Inbound call handling, lead qualification & call routing.",
      "Agreed business-system integrations.",
      "Monitoring and performance reviews.",
    ],
  },
  {
    title: "Connected AI Business System",
    price: "$5,000",
    currency: "USD",
    summary: "Implementation from $5,000 · Managed operation from $850/month",
    description:
      "Multi-channel voice & chat agents connected directly to your CRM and operations.",
    features: [
      "Multiple AI agents or channels (voice & chat).",
      "Business-specific workflows.",
      "CRM and calendar integrations.",
      "Centralised agent management.",
      "Monitoring and ongoing optimisation.",
    ],
  },
];
