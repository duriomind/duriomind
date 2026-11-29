import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-next-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Duriomind | Custom AI Agents & Business Automation",
  description:
    "Duriomind designs, builds and manages custom AI voice agents, chat agents and business automation systems tailored to your business.",
  keywords: [
    "Duriomind",
    "custom AI agents",
    "AI voice agents",
    "AI chat agents",
    "business automation",
    "custom AI engineering",
  ],
  alternates: {
    canonical: "https://duriomind.com/",
  },
  openGraph: {
    title: "AI Agents Built Around Your Business | Duriomind",
    description:
      "Custom AI agents, voice automation and connected business workflows. From engineering to deployment and ongoing management.",
    url: "https://duriomind.com/",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#F2F2F2] text-[#1a1c1c] font-sans flex flex-col selection:bg-[#282914] selection:text-[#F2F2F2]">
        {children}
      </body>
    </html>
  );
}
