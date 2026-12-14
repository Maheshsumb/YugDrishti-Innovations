"use client";

import { useState, type FormEvent } from "react";
import { Mail, Phone, MapPin, Building, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { brandConfig } from "@/brand.config";
import { servicePillars } from "@/lib/site-data";

interface FormState {
  name: string;
  email: string;
  phone: string;
  service: string;
  brief: string;
}

const initialForm: FormState = {
  name: "",
  email: "",
  phone: "",
  service: servicePillars[0].title,
  brief: "",
};

export function ContactSection() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState<string>("");

  const validate = (): string | null => {
    if (form.name.trim().length < 2) {
      return "Please enter your full name.";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      return "Please enter a valid work email address.";
    }
    if (form.phone.trim().length < 7) {
      return "Please enter a valid phone or WhatsApp number.";
    }
    if (form.brief.trim().length < 10) {
      return "Please provide a brief overview of your project (at least 10 characters).";
    }
    return null;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const errorMsg = validate();
    if (errorMsg) {
      setStatus("error");
      setFeedback(errorMsg);
      return;
    }

    setStatus("submitting");
    setFeedback("");

    const externalEndpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;

    if (externalEndpoint) {
      try {
        const res = await fetch(externalEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(form),
        });

        if (!res.ok) {
          throw new Error("Unable to submit inquiry.");
        }

        setStatus("success");
        setFeedback(
          `Thank you! Your project inquiry has been sent to ${brandConfig.contact.email}.`
        );
        setForm(initialForm);
        return;
      } catch {
        setStatus("error");
        setFeedback(
          `Could not submit via form endpoint. Please email us directly at ${brandConfig.contact.email}.`
        );
        return;
      }
    }

    // Static export mode: open pre-filled email client directly without failing on a missing API server
    const subject = `Project Inquiry: ${form.service || "Software Engineering"}`;
    const body = `Name: ${form.name}\nEmail: ${form.email}\nPhone/WhatsApp: ${form.phone}\nService: ${form.service}\n\nProject Brief:\n${form.brief}`;
    const directMailto = `mailto:${brandConfig.contact.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = directMailto;
    setStatus("success");
    setFeedback(
      `Your email client has been opened with your inquiry for ${brandConfig.contact.email}. You can also message us on WhatsApp at ${brandConfig.contact.phone}.`
    );
  };

  const mailtoHref = `mailto:${brandConfig.contact.email}?subject=${encodeURIComponent(
    `Project Inquiry: ${form.service || "Software Engineering"}`
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nEmail: ${form.email}\nPhone/WhatsApp: ${form.phone}\nService: ${form.service}\n\nProject Brief:\n${form.brief}`
  )}`;

  return (
    <section id="contact" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left column: Official Registered Business Details */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#EE4900]">
              Start a Conversation
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#232526] sm:text-4xl">
              Discuss Your Project
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Share your requirements and our engineering team will respond within one business
              day with a structured technical consultation.
            </p>

            <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50/70 p-6">
              <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-slate-500">
                Official Registered Business Details
              </h3>

              <dl className="mt-5 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Building className="mt-0.5 h-4 w-4 shrink-0 text-[#EE4900]" />
                  <div>
                    <dt className="font-medium text-slate-500">Legal Entity Name</dt>
                    <dd className="mt-0.5 font-semibold text-[#232526]">
                      {brandConfig.legalName}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#EE4900]" />
                  <div>
                    <dt className="font-medium text-slate-500">Registered Address</dt>
                    <dd className="mt-0.5 leading-relaxed text-[#232526]">
                      {brandConfig.address.full}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#EE4900]" />
                  <div>
                    <dt className="font-medium text-slate-500">Email</dt>
                    <dd className="mt-0.5">
                      <a
                        href={`mailto:${brandConfig.contact.email}`}
                        className="font-medium text-[#232526] underline decoration-slate-300 underline-offset-4 hover:text-[#EE4900] hover:decoration-[#EE4900]"
                      >
                        {brandConfig.contact.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#EE4900]" />
                  <div>
                    <dt className="font-medium text-slate-500">Phone / WhatsApp</dt>
                    <dd className="mt-0.5">
                      <a
                        href={brandConfig.contact.phoneHref}
                        className="font-medium text-[#232526] underline decoration-slate-300 underline-offset-4 hover:text-[#EE4900] hover:decoration-[#EE4900]"
                      >
                        {brandConfig.contact.phone}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>
            </div>
          </div>

          {/* Right column: Interactive Inquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-wide text-slate-700"
                  >
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Aarav Kulkarni"
                    className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#232526] placeholder:text-slate-400 focus:border-[#EE4900] focus:outline-none focus:ring-2 focus:ring-[#EE4900]/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-wide text-slate-700"
                  >
                    Work Email *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="name@company.com"
                    className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#232526] placeholder:text-slate-400 focus:border-[#EE4900] focus:outline-none focus:ring-2 focus:ring-[#EE4900]/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-semibold uppercase tracking-wide text-slate-700"
                  >
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98XXX XXXXX"
                    className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#232526] placeholder:text-slate-400 focus:border-[#EE4900] focus:outline-none focus:ring-2 focus:ring-[#EE4900]/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-service"
                    className="block text-xs font-semibold uppercase tracking-wide text-slate-700"
                  >
                    Service Needed *
                  </label>
                  <select
                    id="contact-service"
                    name="service"
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#232526] focus:border-[#EE4900] focus:outline-none focus:ring-2 focus:ring-[#EE4900]/15"
                  >
                    {servicePillars.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                    <option value="Other / Custom Consultation">
                      Other / Custom Consultation
                    </option>
                  </select>
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-brief"
                  className="block text-xs font-semibold uppercase tracking-wide text-slate-700"
                >
                  Project Brief *
                </label>
                <textarea
                  id="contact-brief"
                  name="brief"
                  rows={4}
                  required
                  value={form.brief}
                  onChange={(e) => setForm({ ...form, brief: e.target.value })}
                  placeholder="Briefly describe your goals, timeline, and key workflows..."
                  className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#232526] placeholder:text-slate-400 focus:border-[#EE4900] focus:outline-none focus:ring-2 focus:ring-[#EE4900]/15"
                />
              </div>

              {status === "error" && (
                <div
                  role="alert"
                  className="mt-4 flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{feedback}</span>
                </div>
              )}

              {status === "success" && (
                <div
                  role="status"
                  className="mt-4 flex items-start gap-2.5 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{feedback}</span>
                </div>
              )}

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#EE4900] px-6 py-3 text-sm font-semibold text-white shadow-xs transition-all hover:bg-[#D64000] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  {status === "submitting" ? "Sending Inquiry..." : "Submit Project Inquiry"}
                </button>

                <a
                  href={mailtoHref}
                  className="inline-flex items-center justify-center gap-1.5 text-xs font-medium text-slate-600 underline decoration-slate-300 underline-offset-4 hover:text-[#EE4900]"
                >
                  Or send directly via Email client
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
