import Image from "next/image";
import { brandConfig } from "@/brand.config";
import { engineeringPrinciples } from "@/lib/site-data";

export function AboutSection() {
  return (
    <section id="about" className="border-b border-slate-200 bg-slate-50/50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#EE4900]">
              Why {brandConfig.legalName}
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#232526] sm:text-4xl">
              Engineering Precision. Long-Term Reliability.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Headquartered in Pune, Maharashtra, {brandConfig.legalName} is a registered Indian
              MSME software engineering studio focused on building dependable digital infrastructure
              for growing startups and established enterprises.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              We combine principal-level architecture with transparent execution—delivering clean,
              documented, and maintainable software that gives your organization a lasting
              operational advantage.
            </p>

            {/* Subtle architectural brand mark panel */}
            <div className="mt-8 flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4">
              <Image
                src={brandConfig.assets.iconOnlyPng}
                alt={`${brandConfig.legalName} Emblem`}
                width={56}
                height={56}
                className="h-14 w-14 shrink-0 rounded-lg border border-slate-100 object-contain p-1"
              />
              <div>
                <p className="font-display text-sm font-semibold text-[#232526]">
                  {brandConfig.legalName}
                </p>
                <p className="text-xs text-slate-500">{brandConfig.tagline}</p>
                <p className="mt-1 text-xs font-medium text-slate-600">
                  Ravet, Pimpri-Chinchwad, Pune — India
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
            {engineeringPrinciples.map((principle) => (
              <div
                key={principle.title}
                className="rounded-xl border border-slate-200 bg-white p-6"
              >
                <h3 className="font-display text-sm font-semibold text-[#232526]">
                  {principle.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {principle.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
