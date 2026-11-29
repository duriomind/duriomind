export interface NavItem {
  label: string;
  href: string;
}

export const siteConfig = {
  name: "Duriomind",
  brandSubline: "AI ENGINEERING",
  eyebrow: "CUSTOM AI ENGINEERING & MANAGED SERVICES",
  headline: "AI agents built around the way your business works.",
  description:
    "We design, build and manage intelligent AI agents that understand your business, communicate with your customers and execute real business workflows. From AI-powered voice and chat to custom business automation, we turn complex business requirements into reliable, connected AI systems.",
  footerTagline: "Custom AI agents. Built around your business.",
  directEmail: "duriomind@gmail.com",
  phoneDisplay: "+91 9111951752",
  phoneHref: "tel:+919111951752",
  whatsappHref: "https://wa.me/919111951752",
  copyright: "© 2026 Duriomind. All rights reserved.",
  navItems: [
    { label: "Solutions", href: "#services" },
    { label: "Industries", href: "#industries" },
    { label: "How we work", href: "#architecture" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ] as NavItem[],
  footerColumns: [
    {
      heading: "SOLUTIONS",
      links: [
        { label: "AI Voice Agents", href: "#services" },
        { label: "AI Chat Agents", href: "#services" },
        { label: "Workflow Automation", href: "#services" },
        { label: "Custom Integrations", href: "#services" },
      ],
    },
    {
      heading: "INDUSTRIES",
      links: [
        { label: "Real Estate", href: "#industries" },
        { label: "Hospitality", href: "#industries" },
        { label: "Home Services", href: "#industries" },
        { label: "E-commerce", href: "#industries" },
      ],
    },
    {
      heading: "COMPANY & CONNECT",
      links: [
        { label: "How We Work", href: "#architecture" },
        { label: "Pricing", href: "#pricing" },
        { label: "FAQ", href: "#faq" },
        { label: "Book a Discovery Call", href: "#contact" },
      ],
    },
  ],
};
