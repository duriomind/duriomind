export interface NavItem {
  label: string;
  href: string;
}

export const siteConfig = {
  name: "Duriomind",
  brandSubline: "AI ENGINEERING",
  eyebrow: "AI ENGINEERING FOR BUSINESS OPERATIONS",
  headline: "AI agents built around the way your business works.",
  description:
    "We design, build and manage intelligent AI agents that understand your business, communicate with your customers and execute real business workflows. From AI-powered voice and chat to custom business automation, we turn complex business requirements into reliable, connected AI systems.",
  footerTagline: "Custom AI agents. Built around your business.",
  directEmail: "duriomind@gmail.com",
  phoneDisplay: "+91 9111951752",
  phoneHref: "tel:+919111951752",
  whatsappNumber: "919111951752",
  whatsappHref: "https://wa.me/919111951752",
  whatsappChatHref:
    "https://wa.me/919111951752?text=Hi%20Duriomind%2C%20I%27d%20like%20to%20discuss%20a%20custom%20AI%20system%20for%20my%20business.",
  calcom: {
    calLink: process.env.NEXT_PUBLIC_CAL_LINK ?? "",
    calOrigin: process.env.NEXT_PUBLIC_CAL_ORIGIN ?? "https://app.cal.com",
    mcpEndpoint: "https://mcp.cal.com/mcp",
  },
  copyright: "© 2026 Duriomind. All rights reserved.",
  navItems: [
    { label: "Demo", href: "/#demo" },
    { label: "Solutions", href: "/#services" },
    { label: "Industries", href: "/#industries" },
    { label: "How we work", href: "/#architecture" },
    { label: "Integrations", href: "/#integrations" },
    { label: "Pricing", href: "/#pricing" },
  ] as NavItem[],
  footerColumns: [
    {
      heading: "SOLUTIONS",
      links: [
        { label: "Live Motion Demo", href: "/#demo" },
        { label: "Business Problems", href: "/#challenge" },
        { label: "Voice & Chat Agents", href: "/#services" },
        { label: "Tech Integrations", href: "/#integrations" },
      ],
    },
    {
      heading: "INDUSTRIES & TRUST",
      links: [
        { label: "Real Estate & Hospitality", href: "/#industries" },
        { label: "Professional Services", href: "/#industries" },
        { label: "How We Work", href: "/#architecture" },
        { label: "Trust & Control", href: "/#trust" },
      ],
    },
    {
      heading: "COMPANY & LEGAL",
      links: [
        { label: "Pricing & Investment", href: "/#pricing" },
        { label: "FAQ", href: "/#faq" },
        { label: "Book via Cal.com", href: "/#contact" },
        { label: "Privacy Policy", href: "/privacy" },
        { label: "Terms of Service", href: "/terms" },
      ],
    },
  ],
};
