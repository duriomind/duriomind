export interface Service {
  category: string;
  categoryNumber: string;
  icon: string;
  title: string;
  description: string;
  deliverables: string[];
  ctaLabel: string;
  ctaHref: string;
}

export const servicesData: Service[] = [
  {
    category: "Category 01",
    categoryNumber: "01 / WEB",
    icon: "web",
    title: "Websites & Digital Experiences",
    description:
      "Make it easier for people to understand your offer, trust your business and take the next step.",
    deliverables: [
      "Business websites and landing pages.",
      "Product catalogues and portfolio sites.",
      "Booking and enquiry journeys.",
      "Responsive, mobile-first interfaces.",
    ],
    ctaLabel: "Explore Web Development →",
    ctaHref: "#contact",
  },
  {
    category: "Category 02",
    categoryNumber: "02 / SYSTEMS",
    icon: "terminal",
    title: "Custom Business Software",
    description:
      "Replace disconnected processes with useful tools designed around your team's real workflows.",
    deliverables: [
      "Customer, team and admin portals.",
      "Booking and subscription systems.",
      "Payments, billing and dashboards.",
      "Role-based access and integrations.",
    ],
    ctaLabel: "Explore Custom Software →",
    ctaHref: "#contact",
  },
  {
    category: "Category 03",
    categoryNumber: "03 / AUTOMATION",
    icon: "psychology",
    title: "AI Agents & Workflow Automation",
    description:
      "Give routine conversations and repeatable tasks a more consistent, connected path.",
    deliverables: [
      "Voice and chat assistants.",
      "Lead capture and qualification flows.",
      "Appointment and follow-up workflows.",
      "WhatsApp, CRM and task automation.",
    ],
    ctaLabel: "Explore AI Solutions →",
    ctaHref: "#contact",
  },
];

