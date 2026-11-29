export interface CapabilityItem {
  code: string;
  icon: "phone" | "chat" | "workflow" | "plug";
  title: string;
  description: string;
  badge?: string;
  indicator?: "wave" | "flow";
  tags: string[];
  bullets: string[];
  ctaLabel: string;
}

export const capabilitiesData: CapabilityItem[] = [
  {
    code: "01 / VOICE",
    icon: "phone",
    title: "Custom AI Voice Agents",
    description:
      "Intelligent voice agents for inbound and outbound business communication.",
    indicator: "wave",
    tags: ["Inbound Calls", "Outbound Follow-ups", "Live Handoff"],
    bullets: [
      "AI-powered call answering.",
      "Customer enquiry handling.",
      "Lead qualification & appointment scheduling.",
      "Call routing, human handoff & voice experiences.",
    ],
    ctaLabel: "Explore Voice AI",
  },
  {
    code: "02 / CHAT",
    icon: "chat",
    title: "Custom AI Chat Agents",
    description:
      "Business-aware agents across websites and supported messaging channels.",
    badge: "Multi-Channel",
    tags: ["Website Chat", "WhatsApp", "Instagram & Messenger"],
    bullets: [
      "Website AI chat & WhatsApp automation.",
      "Instagram and Messenger integrations.",
      "Customer enquiry, product & service information.",
      "Human handoff and conversation management.",
    ],
    ctaLabel: "Explore Chat AI",
  },
  {
    code: "03 / WORKFLOWS",
    icon: "workflow",
    title: "AI Workflow Automation",
    description: "Connect AI agents to your daily business operations.",
    indicator: "flow",
    tags: ["CRM Sync", "Booking Rules", "Team Alerts"],
    bullets: [
      "Lead capture, qualification & CRM updates.",
      "Appointment, calendar & follow-up workflows.",
      "Notifications, document and data processing.",
      "Custom business process automation.",
    ],
    ctaLabel: "Explore Automation",
  },
  {
    code: "04 / INTEGRATIONS",
    icon: "plug",
    title: "Custom AI Integrations",
    description: "Bring AI into the software your business already uses.",
    badge: "APIs & Systems",
    tags: ["Existing CRM", "REST APIs", "Databases"],
    bullets: [
      "CRM and customer management systems.",
      "Business APIs, databases & booking platforms.",
      "Internal business applications & AI services.",
      "Custom software integrations.",
    ],
    ctaLabel: "Explore Integrations",
  },
];
