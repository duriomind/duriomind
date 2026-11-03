export interface FaqItem {
  question: string;
  answer: string;
}

export const faqData: FaqItem[] = [
  {
    question: "What kind of projects do you take on?",
    answer:
      "Business websites, landing pages, catalogue sites, custom portals, booking and subscription systems, AI agents and workflow automation. The final scope depends on your requirements.",
  },
  {
    question: "How do you decide the price?",
    answer:
      "We estimate based on the agreed features, complexity, integrations, delivery timeline and support requirements. You receive a written proposal before development begins.",
  },
  {
    question: "Can you connect existing tools?",
    answer:
      "Often, yes—when the relevant platform provides suitable access or APIs. Integration availability, provider fees and exact requirements are confirmed during discovery.",
  },
  {
    question: "Do you provide maintenance after launch?",
    answer:
      "Support and ongoing maintenance can be discussed as a separate scope, with its coverage and fees documented before it starts.",
  },
  {
    question: "How does a project begin?",
    answer:
      "We start with a discussion about your goals and requirements. After discovery, we provide a written proposal and project scope for approval.",
  },
];

