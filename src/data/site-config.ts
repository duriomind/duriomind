export interface NavItem {
  label: string;
  href: string;
}

export const siteConfig = {
  name: "Duriomind",
  tagline: "Your next digital move, built with clarity.",
  description:
    "Websites, custom software and AI-powered agents for businesses ready to work smarter. We plan the scope, shape the experience and build practical digital systems around the way your business works.",
  logoUrl:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCmDfRZguiHqy_o7s5jZTR6-yJomT4z9PIQnj1j6GtTfAuHZxAl5OfSX6wLAfxKiLYF4LsuFMdEQstXla1dyzvOrKKpY6qNkKgZK6t4_UemMeb8OfxMLPcGsZUiJASInRBw5tJc3O70H_YIM2Y0rjlgmXYPF4vB7OAT_Za8B6cZYLvPJDzaK9FAMSqvEu4Nl76Qt1eFwTNcanf0SXryhAmUTPxF3bDEpedZnh5Chv-w6bgTZtUwEws",
  footerLogoUrl:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuC9XOnj15X6wrh5RR_CjoYBje_lYLKf6Y8C8qFIZ9ZGRsPJxhLrcyhlvVT9Y8MRhwYVUz6qptZTFlLTiLg3lR3KBfEq4NE7O4cSQSD8B0c4PHcpK4AWcA5lm7mYSBxVpTcqcL4OI81bwsPm3qiN4BnvCUWmy9b-nN52dipTgBtRKKdkF8e6AafKsK6tUiV5tyUf-szY2xC3QLPf7OfqVuWGjVnDMXVJawtF8PNmgMWW9u3a8wkvQFM",
  directEmail: "team@duriomind.com",
  directDesk: "hello@duriomind.com",
  slaLatency: "99.98% Latency Spec",
  pipelineStatus: "SYS // RUNNING v2.4",
  copyright: "© 2025 Duriomind. All rights reserved.",
  motto: "Swiss Precision × Computational Intelligence",
  navItems: [
    { label: "Services", href: "#services" },
    { label: "Projects", href: "#projects" },
    { label: "Client Experience", href: "#experience" },
    { label: "Process", href: "#process" },
    { label: "Why Duriomind", href: "#why" },
    { label: "Pricing", href: "#pricing" },
  ] as NavItem[],
  footerLinks: {
    practice: [
      { label: "Services", href: "#services" },
      { label: "Projects", href: "#projects" },
      { label: "Architecture", href: "#services" },
      { label: "Pricing", href: "#pricing" },
    ],
    agency: [
      { label: "Experience", href: "#experience" },
      { label: "Process", href: "#process" },
      { label: "Why Duriomind", href: "#why" },
      { label: "Systems", href: "#faq" },
    ],
    engagement: [
      { label: "Contact", href: "#contact" },
      { label: "Project Brief", href: "#contact" },
      { label: "AI Advisory", href: "#services" },
      { label: "Direct Line", href: "mailto:team@duriomind.com" },
    ],
    systemSpecs: [
      { label: "Studio Standards", href: "#process" },
      { label: "Privacy & Terms", href: "#legal" },
    ],
  },
};

