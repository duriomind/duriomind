export interface Project {
  id: string;
  number: string;
  badge: string;
  badgeVariant?: "solid" | "alert" | "subtle";
  title: string;
  subtitle: string;
  description: string;
  previewType: "telemetry" | "image";
  imageUrl?: string;
  imageAlt?: string;
  statusBadge: string;
  statusColor?: string;
  techStack: string[];
  ctaText: string;
  ctaHref: string;
  footerMeta: string;
  telemetryData?: {
    engineName: string;
    engineTag: string;
    stats?: { label: string; value: string; highlight?: boolean }[];
    feedItems?: { label: string; text: string; badge: string; highlight?: boolean }[];
    subnote: string;
    statusLabel: string;
  };
}

export const projectsData: Project[] = [
  {
    id: "servixo",
    number: "01 / 04",
    badge: "CLIENT PROJECT · IN PRODUCTION",
    badgeVariant: "solid",
    title: "Servixo",
    subtitle: "Field Logistics Platform",
    description:
      "A home-services booking and automated dispatch platform synchronizing high-volume customer requests, field technicians, and back-office billing in one coordinated pipeline.",
    previewType: "telemetry",
    statusBadge: "Full Stack Delivery",
    techStack: ["Next.js", "Node.js", "PostgreSQL", "Redis Queue", "Tailwind"],
    ctaText: "Discuss a Similar Platform",
    ctaHref: "#contact",
    footerMeta: "Full Stack Delivery",
    telemetryData: {
      engineName: "SRV // DISPATCH ENGINE v2.4",
      engineTag: "SYNCED · LIVE",
      stats: [
        { label: "Active Jobs", value: "28 Active" },
        { label: "Techs Deployed", value: "19 / 20", highlight: true },
        { label: "SLA Rate", value: "99.8%" },
      ],
      feedItems: [
        {
          label: "ROUTER",
          text: "Central Boiler Replacement #502",
          badge: "DISPATCHED",
        },
        {
          label: "SYNC",
          text: "Automated Calendar & SMS Handshake",
          badge: "VERIFIED",
          highlight: true,
        },
      ],
      subnote: "DISPATCH PIN: LAT 51.507",
      statusLabel: "AUTOMATED SCHEDULING",
    },
  },
  {
    id: "wacrm",
    number: "02 / 04",
    badge: "PRODUCT BUILD · CRM & AUTOMATION",
    badgeVariant: "solid",
    title: "WACRM",
    subtitle: "Conversation Pipeline",
    description:
      "A WhatsApp-native CRM engineered for sales and dispatch teams. Organizes real-time inbound enquiries, automates qualification flows, and syncs directly into team CRMs.",
    previewType: "telemetry",
    statusBadge: "Workflow Engine",
    techStack: ["Python", "FastAPI", "Meta Graph API", "Redis", "Webhook Bus"],
    ctaText: "Discuss CRM Automation",
    ctaHref: "#contact",
    footerMeta: "Workflow Engine",
    telemetryData: {
      engineName: "WACRM // FLOW ENGINE v1.4",
      engineTag: "WEBHOOK: LIVE",
      stats: [
        { label: "Lead Response", value: "<15s SLA" },
        { label: "Qualification", value: "98.2%", highlight: true },
        { label: "Sync Engine", value: "Postgres + CRM" },
      ],
      feedItems: [
        {
          label: "LEAD #892",
          text: "Quotation for 5 commercial units with install timeline",
          badge: "HIGH PRIORITY",
        },
        {
          label: "PIPELINE",
          text: "Intake → Classify → Notify (Slack & HubSpot Synced)",
          badge: "AUTOMATED",
          highlight: true,
        },
      ],
      subnote: "RUNTIME: 42ms",
      statusLabel: "NEXT: DISPATCH_PROPOSAL",
    },
  },
  {
    id: "dermoai",
    number: "03 / 04",
    badge: "BUILDING · CLINIC AI AGENT",
    badgeVariant: "alert",
    title: "DermoAI",
    subtitle: "AI Employee for Clinics",
    description:
      "AI employee for outpatient clinics that handles WhatsApp conversations, answers verified questions, captures qualified leads, and schedules appointments automatically.",
    previewType: "image",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBheTGcpbJrvNYgHes4cyKX0uCVk7UWX4wQp5D1YO0BKhN4O1YWtN-vpVdEdq-es3x93jTz2DKPJnbA2Y2cN01g2EhyyhJ-t3n5WZL2w0IpJvfkOOjkssVMAX70h_nqjogTRiiXxFNWZpWqLH6bN-D517DTB1v8lU7ZkWlCTw3cDRxl1qxiQMmSS5NBOC-f48GzJDfe2AvPRvfTkxO6xkTHmZPLauKGQAMDqOBFIxj-ibp2TCflJw4",
    imageAlt: "Dermo AI Product Preview",
    statusBadge: "Building",
    techStack: [
      "TypeScript",
      "Next.js",
      "React",
      "PostgreSQL",
      "Prisma",
      "WhatsApp API",
    ],
    ctaText: "View Details & Demo",
    ctaHref: "https://demo.dermo.in/",
    footerMeta: "Live Staging Available",
  },
  {
    id: "sendry",
    number: "04 / 04",
    badge: "INFRASTRUCTURE · OBSERVABILITY",
    badgeVariant: "solid",
    title: "Sendry",
    subtitle: "API Observability Platform",
    description:
      "Event-driven API observability platform featuring asynchronous telemetry ingestion, RabbitMQ-powered processing, dead-letter monitoring, and zero-overhead performance tracking.",
    previewType: "image",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBTBogL-Xxx5ufnx0THEvU6r4v3MZEIzn-c0dMHqrxSlpCZdBkFP_GoFmMp34_ke0Gd02BNZxNjF26dqQrA6yJDFL2zKjRFdgXKnmIucRgxs8ueLqSLxChH0LIKnvv-nra1tfUHNUYVhMs7ig3D6S3Y1a6YiGS0qAtgDRJ2kRFAASOwtqGpuPDXFGUdbpBtAGxpNYhu5SOeeFLw-bwECfo0OSQmWXUKvQgtMQzmeLK2o6CF3lfjTFM",
    imageAlt: "Sendry API Observability Dashboard Preview",
    statusBadge: "All Systems Operational",
    techStack: [
      "React",
      "Node.js",
      "RabbitMQ",
      "PostgreSQL",
      "Redis",
      "Docker",
    ],
    ctaText: "View Details & Architecture",
    ctaHref: "#contact",
    footerMeta: "All Systems Operational",
  },
];

