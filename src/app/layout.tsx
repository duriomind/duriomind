import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Duriomind — Premium Software & AI Engineering Studio",
  description:
    "Websites, custom business software, and AI-powered agents built with Swiss precision and computational clarity. Scoped with certainty, delivered directly by senior engineers.",
  keywords: [
    "Duriomind",
    "software agency",
    "AI agents",
    "custom software",
    "web development",
    "business automation",
    "Next.js",
  ],
  icons: {
    icon: "https://lh3.googleusercontent.com/aida-public/AB6AXuCmDfRZguiHqy_o7s5jZTR6-yJomT4z9PIQnj1j6GtTfAuHZxAl5OfSX6wLAfxKiLYF4LsuFMdEQstXla1dyzvOrKKpY6qNkKgZK6t4_UemMeb8OfxMLPcGsZUiJASInRBw5tJc3O70H_YIM2Y0rjlgmXYPF4vB7OAT_Za8B6cZYLvPJDzaK9FAMSqvEu4Nl76Qt1eFwTNcanf0SXryhAmUTPxF3bDEpedZnh5Chv-w6bgTZtUwEws",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth antialiased`}>
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..24,400..600,0..1,0&display=swap"
        />
      </head>
      <body className="min-h-screen bg-[#F2F2F2] text-[#1a1c1c] font-sans flex flex-col selection:bg-[#282914] selection:text-[#F2F2F2]">
        {children}
      </body>
    </html>
  );
}
