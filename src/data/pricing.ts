export interface PricingTier {
  id: string;
  badge: string;
  number: string;
  title: string;
  description: string;
  price: string;
  priceSuffix?: string;
  priceSubtitle: string;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
  featured?: boolean;
}

export const pricingTiersData: PricingTier[] = [
  {
    id: "sprint",
    badge: "FIXED SCOPE · 3–5 WEEKS",
    number: "01 / 03",
    title: "Sprint & MVP Build",
    description: "For new products, MVPs, and focused digital tools.",
    price: "From $4,500",
    priceSubtitle: "Fixed deliverable",
    features: [
      "Full product discovery & architecture blueprint",
      "Modern frontend + backend API engineering",
      "Database schema design & cloud deployment",
      "Complete handover with 14-day warranty & documentation",
    ],
    ctaLabel: "Scope an MVP Build",
    ctaHref: "#contact",
  },
  {
    id: "custom",
    badge: "MOST SOUGHT · 6–10 WEEKS",
    number: "02 / 03",
    title: "Custom Systems & AI",
    description:
      "For custom business software, client portals, and bespoke AI agents.",
    price: "From $8,500",
    priceSubtitle: "Milestone-based",
    features: [
      "End-to-end custom web portal or workflow engine",
      "Custom AI assistant / agent integration & qualification logic",
      "Role-based access control, billing/CRM/WhatsApp webhooks",
      "Staging reviews, user acceptance testing & post-launch support",
    ],
    ctaLabel: "Discuss Custom Solution",
    ctaHref: "#contact",
    featured: true,
  },
  {
    id: "retainer",
    badge: "ONGOING PARTNERSHIP · MONTHLY",
    number: "03 / 03",
    title: "Advisory & Dedicated Sprint",
    description:
      "For teams needing continuous engineering, optimization, and technical direction.",
    price: "From $3,800",
    priceSuffix: "/mo",
    priceSubtitle: "Dedicated capacity",
    features: [
      "Dedicated fractional senior engineering & architecture time",
      "Rapid iteration on existing systems, features & automations",
      "Weekly syncs, async ticket progress & direct collaboration",
      "Pause or adjust scope at the end of each billing cycle",
    ],
    ctaLabel: "Explore Retainer",
    ctaHref: "#contact",
  },
];

