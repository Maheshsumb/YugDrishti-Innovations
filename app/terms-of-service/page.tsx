import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { brandConfig } from "@/brand.config";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service governing the use of ${brandConfig.legalName} websites, software products, and engineering services.`,
};

export default function TermsOfServicePage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-16 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 hover:text-[#EE4900]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Home
        </Link>

        <h1 className="font-display mt-6 text-3xl font-bold tracking-tight text-[#232526] sm:text-4xl">
          Terms of Service
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Effective Date: December 2026 • {brandConfig.legalName}
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700">
          <section>
            <h2 className="font-display text-lg font-semibold text-[#232526]">
              1. Acceptance of Terms
            </h2>
            <p className="mt-2">
              By accessing this website or engaging {brandConfig.legalName} for software, mobile
              application, CRM, or automation services, you agree to these Terms of Service and all
              applicable laws.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-[#232526]">
              2. Scope of Services &amp; Deliverables
            </h2>
            <p className="mt-2">
              Specific project scopes, timelines, milestones, intellectual property transfers, and
              support SLAs are governed by mutually executed Statements of Work (SOW) or Master
              Service Agreements (MSA).
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-[#232526]">
              3. Intellectual Property
            </h2>
            <p className="mt-2">
              All brand marks, logos, and content published on this website are the property of{" "}
              {brandConfig.legalName}. Custom client deliverables are assigned according to the
              applicable project agreement upon full settlement of milestones.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-[#232526]">
              4. Governing Law &amp; Jurisdiction
            </h2>
            <p className="mt-2">
              These Terms are governed by the laws of India, with exclusive jurisdiction in the
              courts of Pune, Maharashtra.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-[#232526]">
              5. Registered Office
            </h2>
            <div className="mt-3 rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-700">
              <p className="font-semibold text-[#232526]">{brandConfig.legalName}</p>
              <p>{brandConfig.address.full}</p>
              <p className="mt-1">Email: {brandConfig.contact.email}</p>
              <p>Phone: {brandConfig.contact.phone}</p>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
