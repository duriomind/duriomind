# Duriomind Agency Landing Page

A modern, high-performance landing page for **Duriomind** built with **Next.js 16** (App Router, Turbopack), **Tailwind CSS v4**, and **Inter font**. Styled in accordance with the Swiss precision architectural minimalism design language from the Stitch prototype.

---

## 🏗️ Architecture & Component Hierarchy

The project is structured into modular components and a centralized data layer to make content updates trivial and future extensions easy to maintain without editing complex JSX layouts:

```
src/
├── app/
│   ├── globals.css                # Tailwind CSS v4 design tokens & base typography
│   ├── layout.tsx                 # Root layout with Inter font & Material Symbols
│   └── page.tsx                   # Main entry assembling modular sections
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx             # Sticky header with responsive mobile sheet menu
│   │   └── Footer.tsx             # Dark Swiss minimalist studio footer & status spec
│   ├── sections/
│   │   ├── HeroSection.tsx        # Hero with interactive live pipeline monitor widget
│   │   ├── ServicesSection.tsx    # 3 core practice areas (Web, Software, AI)
│   │   ├── IndustriesSection.tsx  # 4 vertical sectors (Healthcare, Services, Retail, Ops)
│   │   ├── ProjectsSection.tsx    # Selected projects (Servixo, WACRM, DermoAI, Sendry)
│   │   ├── ClientExperienceSection.tsx # 3-stage delivery & authentic integrity policy
│   │   ├── TechStackSection.tsx   # Production-grade technology stack pills
│   │   ├── HowWeWorkSection.tsx   # 4-step execution framework (Discover, Define, Build, Launch)
│   │   ├── WhyUsSection.tsx       # 4 core engineering pillars
│   │   ├── PricingSection.tsx     # 3 transparent pricing tiers & commercial guarantee
│   │   ├── FaqSection.tsx         # Interactive accessible accordion FAQ
│   │   └── ContactSection.tsx     # Project enquiry form with live submission state
│   └── ui/                        # shadcn-inspired primitives
│       ├── accordion.tsx          # Smooth animated accordion component
│       ├── badge.tsx              # Swiss monospace status badges
│       ├── button.tsx             # Polished button styles (default, secondary, outline, dark)
│       └── card.tsx               # Hairline architectural cards
├── data/                          # 📝 Centralized data for 1-step updates
│   ├── site-config.ts             # Brand metadata, direct lines, navigation & footer links
│   ├── services.ts                # Services content & checklists
│   ├── industries.ts              # Target industries & tags
│   ├── projects.ts                # Case studies, telemetry simulations & preview links
│   ├── process.ts                 # Workflow steps, client stages & tech stack
│   ├── why-us.ts                  # Core pillars & value propositions
│   ├── pricing.ts                 # Pricing tiers, feature lists & durations
│   └── faq.ts                     # Frequently asked questions & answers
└── lib/
    └── utils.ts                   # cn() tailwind class merging utility
```

---

## 🚀 Getting Started

### Development
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build
```bash
npm run build
npm run start
```

---

## 🎨 Design System Specifications

- **Primary / Olive Charcoal**: `#282914`
- **Secondary / Pure Black**: `#000000`
- **Neutral Surface / Canvas**: `#F2F2F2`
- **Surface Pure**: `#FFFFFF`
- **Accent Red / Alert**: `#ba1a1a`
- **Accent Muted**: `#c9c8a9`
- **Typography**: Inter (`next/font/google`) & Google Material Symbols Outlined
- **Border Rules**: 1px solid `#000000` crisp architectural dividers and micro-radii (`rounded-sm`)
