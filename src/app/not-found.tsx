import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="w-full bg-[#F4F7FA] pt-[80px] flex-1 flex items-center">
        <div className="site-frame px-4 sm:px-8 lg:px-12 py-24 text-center">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#6594AA]/15 border border-[#19446A]/20 font-label-caption text-[11px] uppercase tracking-widest text-[#19446A] mb-4 font-bold">
            404 · PAGE NOT FOUND
          </span>
          <h1 className="font-heading-section text-3xl sm:text-4xl text-[#071B2B] mb-3">
            This page could not be found.
          </h1>
          <p className="text-sm sm:text-base text-[#071B2B]/75 max-w-md mx-auto mb-8">
            The link you followed may have moved. Return to the homepage to
            explore our AI solutions or book a discovery call.
          </p>
          <Link
            href="/"
            className="inline-flex items-center justify-center px-6 h-11 rounded-lg bg-[#19446A] text-[#FFFFFF] font-semibold text-sm hover:bg-[#11503F] transition-colors"
          >
            Back to Duriomind Home →
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
