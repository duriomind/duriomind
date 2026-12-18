import Link from "next/link";
import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy | Duriomind",
  description:
    "How Duriomind handles enquiry data, appointment scheduling, and client system privacy across India and Australia.",
};

export default function PrivacyPage() {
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
              Privacy Policy
            </h1>
            <p className="text-sm text-[#071B2B]/80 leading-relaxed">
              Duriomind collects contact details, company information, and
              project notes submitted through our discovery form, Cal.com
              booking scheduler, email ({siteConfig.directEmail}), or WhatsApp (
              {siteConfig.phoneDisplay}) solely to evaluate and deliver requested
              AI engineering services.
            </p>
            <h2 className="font-heading-card text-lg text-[#071B2B]">
              Data Usage &amp; Client Ownership
            </h2>
            <p className="text-sm text-[#071B2B]/80 leading-relaxed">
              We do not sell enquiry data. In production AI deployments,
              customers hold direct billing and administrative control over
              their third-party LLM, telephony, messaging, and database
              accounts, with retention and access scopes configured to match
              applicable Indian (DPDP) and Australian (APP) privacy obligations.
            </p>
            <h2 className="font-heading-card text-lg text-[#071B2B]">
              Contact &amp; Deletion Requests
            </h2>
            <p className="text-sm text-[#071B2B]/80 leading-relaxed">
              To request updates or deletion of your enquiry information, email{" "}
              <a
                href={`mailto:${siteConfig.directEmail}`}
                className="font-semibold text-[#19446A] hover:text-[#11503F] underline"
              >
                {siteConfig.directEmail}
              </a>
              .
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
