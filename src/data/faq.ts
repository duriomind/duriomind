export interface FaqItem {
  question: string;
  answer: string;
}

export const faqData: FaqItem[] = [
  {
    question: "What types of AI agents does Duriomind build?",
    answer:
      "We build custom AI voice agents, chat agents and business automation systems. These can support customer enquiries, lead qualification, appointment scheduling, information retrieval and approved business workflows.",
  },
  {
    question: "Do you build custom AI agents or use ready-made templates?",
    answer:
      "We engineer solutions around your business requirements using reusable infrastructure, configurable components and custom integrations. The agent's behaviour, knowledge, workflows and connected systems are tailored to your business.",
  },
  {
    question: "Can AI agents work across multiple communication channels?",
    answer:
      "Depending on the project and available integrations, we can connect agents to WhatsApp, Instagram, Messenger, website chat and phone systems.",
  },
  {
    question: "Can an AI agent understand our specific business?",
    answer:
      "Yes. Agents can use your approved business information, documents, FAQs, products, services and operating policies to provide context-aware responses.",
  },
  {
    question: "Can AI agents perform actions, not just answer questions?",
    answer:
      "Yes. We can integrate approved tools to create CRM records, check availability, schedule appointments, update information and trigger business workflows.",
  },
  {
    question: "Can you integrate with our existing CRM and software?",
    answer:
      "We assess your current software, APIs and integration requirements before confirming what can be connected.",
  },
  {
    question: "Can a human take over when an AI agent needs help?",
    answer:
      "Yes. We can configure escalation and human handoff mechanisms for complex, sensitive or unsupported situations.",
  },
  {
    question: "How much does a custom AI agent cost?",
    answer:
      "Implementation prices start from $2,000 USD for chat agents, $2,750 USD for voice agents and $5,000 USD for connected AI business systems. Managed services and third-party usage are quoted separately.",
  },
  {
    question: "How long does implementation take?",
    answer:
      "The timeline depends on workflow complexity, integrations, business knowledge and testing requirements. We provide a delivery plan after discovery.",
  },
  {
    question: "Do you provide ongoing maintenance and support?",
    answer:
      "Yes. Managed services can include monitoring, troubleshooting, knowledge updates, agent evaluation and integration maintenance, according to your service agreement.",
  },
];
