export interface IndustrySector {
  sectorLabel: string;
  icon: "grid" | "briefcase" | "wrench" | "store";
  title: string;
  description: string;
  footerLabel: string;
}

export const industriesData: IndustrySector[] = [
  {
    sectorLabel: "SECTOR 01",
    icon: "grid",
    title: "Real Estate & Property Management",
    description:
      "Automate property enquiries, qualify buyers and tenants, answer approved property questions, coordinate viewings and update CRM systems.",
    footerLabel: "Property Enquiries",
  },
  {
    sectorLabel: "SECTOR 02",
    icon: "briefcase",
    title: "Hospitality & Serviced Apartments",
    description:
      "Handle guest enquiries, provide booking information, coordinate routine guest requests and connect customer communication with operational teams.",
    footerLabel: "Guest Operations",
  },
  {
    sectorLabel: "SECTOR 03",
    icon: "wrench",
    title: "Home & Professional Services",
    description:
      "Answer service enquiries, qualify potential customers, coordinate appointments and connect agents with existing business systems.",
    footerLabel: "Service Intake",
  },
  {
    sectorLabel: "SECTOR 04",
    icon: "store",
    title: "E-commerce & Retail",
    description:
      "Support product enquiries, order-related questions, delivery information and customer-service workflows.",
    footerLabel: "Retail Support",
  },
];
