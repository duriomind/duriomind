import Link from "next/link";
import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Terms of Service | Duriomind",
  description:
    "Commercial scope, implementation, maintenance, and third-party usage billing terms for Duriomind engagements.",
};

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main className="w-full bg-[#F4F7FA] pt-[80px] flex-1">
        <div className="site-frame px-4 sm:px-8 lg:px-12 py-16 lg:py-24">
          <div className="max-w-3xl mx-auto rounded-2xl bg-[#FFFFFF] border border-[#071B2B]/12 p-8 sm:p-10 space-y-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#19446A] hover:text-[#11503F]"
            >
              ← Back to Duriomind
            </Link>
            <h1 className="font-heading-section text-3xl text-[#071B2B]">
              Terms of Service
            </h1>
            <p className="text-sm text-[#071B2B]/80 leading-relaxed">
              Every Duriomind engagement is governed by a written project scope
              covering deliverables, integrations, exclusions, one-time
              implementation fees, and optional fixed monthly maintenance.
            </p>
            <h2 className="font-heading-card text-lg text-[#071B2B]">
              Third-Party Usage &amp; Out-of-Scope Work
            </h2>
            <p className="text-sm text-[#071B2B]/80 leading-relaxed">
              Third-party AI model tokens, telephony minutes, WhatsApp Business
              messaging charges, and cloud infrastructure fees are billed
              directly by those providers to the client. Features or
              integrations outside the agreed specification are scoped and
              quoted separately prior to implementation.
            </p>
            <h2 className="font-heading-card text-lg text-[#071B2B]">
              Questions
            </h2>
            <p className="text-sm text-[#071B2B]/80 leading-relaxed">
              Contact{" "}
              <a
                href={`mailto:${siteConfig.directEmail}`}
                className="font-semibold text-[#19446A] hover:text-[#11503F] underline"
              >
                {siteConfig.directEmail}
              </a>{" "}
              for scope or agreement enquiries.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
