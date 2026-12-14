import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { brandConfig } from "@/brand.config";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${brandConfig.legalName}, outlining how we collect, use, and safeguard client and application data.`,
};

export default function PrivacyPolicyPage() {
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
          Privacy Policy
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Effective Date: December 2026 • {brandConfig.legalName}
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700">
          <section>
            <h2 className="font-display text-lg font-semibold text-[#232526]">
              1. Overview
            </h2>
            <p className="mt-2">
              {brandConfig.legalName} (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;)
              respects your privacy and is committed to protecting personal and business
              information shared through our website, mobile applications, and software services.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-[#232526]">
              2. Information We Collect
            </h2>
            <p className="mt-2">
              When you submit a project inquiry or engage with our services, we may collect your
              name, work email address, phone or WhatsApp number, company details, and project
              requirements. We do not sell or rent personal information to third parties.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-[#232526]">
              3. How We Use Information
            </h2>
            <p className="mt-2">
              Collected information is used strictly to respond to consultation requests, prepare
              technical proposals, deliver contracted software engineering services, and fulfill
              legal or regulatory obligations.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-[#232526]">
              4. Data Security &amp; Retention
            </h2>
            <p className="mt-2">
              We implement industry-standard technical and organizational safeguards—including
              encrypted transport (HTTPS/TLS) and restricted access controls—to protect client
              records. Data is retained only for as long as necessary to provide services or comply
              with applicable Indian law.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-[#232526]">
              5. Contact &amp; Grievance Officer
            </h2>
            <p className="mt-2">
              For privacy inquiries, data access, or deletion requests, please contact:
            </p>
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
