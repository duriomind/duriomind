export interface Industry {
  sector: string;
  code: string;
  icon: string;
  title: string;
  description: string;
  tag: string;
}

export const industriesData: Industry[] = [
  {
    sector: "SECTOR 01",
    code: "01",
    icon: "local_hospital",
    title: "Clinics & Healthcare Teams",
    description: "Patient enquiry flows, booking synchronization, digital presence.",
    tag: "Specialized Setup",
  },
  {
    sector: "SECTOR 02",
    code: "02",
    icon: "home_repair_service",
    title: "Home & Local Services",
    description: "Dispatch scheduling, subscription maintenance, customer management.",
    tag: "Service Logistics",
  },
  {
    sector: "SECTOR 03",
    code: "03",
    icon: "storefront",
    title: "Retail, Wholesalers & Brands",
    description: "Dynamic product catalogues, WhatsApp-based order enquiries, admin controls.",
    tag: "Direct Commerce",
  },
  {
    sector: "SECTOR 04",
    code: "04",
    icon: "business_center",
    title: "Professional Service Businesses",
    description: "Client portals, automated intake, document handover systems.",
    tag: "Operations Stream",
  },
];

