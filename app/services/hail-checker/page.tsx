import type { Metadata } from "next";
import { CloudLightning } from "lucide-react";
import HailCheckerWidget from "./HailCheckerWidget";

export const metadata: Metadata = {
  title: {
    absolute: "Free Central Texas Hail Checker | McCannical Roofing",
  },
  description:
    "Check official NWS Storm Prediction Center hail reports (1.00\"+) within 5 miles of your Central Texas home over the last 6 years.",
  alternates: {
    canonical: "/services/hail-checker",
  },
  openGraph: {
    title: "Free Central Texas Hail Checker | McCannical Roofing",
    description:
      "Check official NWS Storm Prediction Center hail reports (1.00\"+) within 5 miles of your Central Texas home over the last 6 years.",
    url: "https://www.mccannicalroofing.com/services/hail-checker",
    siteName: "McCannical Roofing",
    type: "website",
  },
};

export default function HailCheckerPage() {
  return (
    <section className="relative w-full bg-[#101317] text-white overflow-hidden font-['Segoe_UI',system-ui,-apple-system,sans-serif]">
      {/* Ambient Background Glows */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-[#65C142]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-[#65C142]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative pt-48 sm:pt-56 lg:pt-60 pb-24 sm:pb-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header (single H1) */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#65C142]/15 border border-[#65C142]/40 text-[#65C142] text-xs font-extrabold uppercase tracking-[0.25em] mb-6 backdrop-blur-md">
            <CloudLightning size={14} /> Storm History Lookup
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
            Central Texas <br />
            <span className="text-[#65C142]">Hail Checker</span>
          </h1>
          <p className="text-gray-300 text-base sm:text-lg mt-5 leading-relaxed">
            Instantly see verified National Weather Service hail reports near your
            property and find out if your roof may qualify for a free storm inspection.
          </p>
        </div>

        {/* Interactive Hail Checker Widget */}
        <HailCheckerWidget />
      </div>
    </section>
  );
}
