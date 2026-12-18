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
  metadataBase: new URL("https://duriomind.com"),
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
    images: [
      {
        url: "/brand/social-banner-og.png",
        width: 1200,
        height: 630,
        alt: "Duriomind — Custom AI Agents & Business Automation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Agents Built Around Your Business | Duriomind",
    description:
      "Custom AI agents, voice automation and connected business workflows.",
    images: ["/brand/social-banner-og.png"],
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
      <body className="min-h-screen bg-[#F4F7FA] text-[#071B2B] font-sans flex flex-col selection:bg-[#19446A] selection:text-[#FFFFFF]">
        {children}
      </body>
    </html>
  );
}
