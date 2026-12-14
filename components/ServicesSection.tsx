import {
  Globe,
  Smartphone,
  Building2,
  Users,
  Workflow,
  CloudCog,
  Check,
} from "lucide-react";
import { servicePillars } from "@/lib/site-data";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  "web-engineering": Globe,
  "mobile-apps": Smartphone,
  "enterprise-software": Building2,
  "custom-crm": Users,
  "workflow-automation": Workflow,
  "it-consulting-amc": CloudCog,
};

export function ServicesSection() {
  return (
    <section id="services" className="border-b border-slate-200 bg-slate-50/50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#EE4900]">
            Core Capabilities
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#232526] sm:text-4xl">
            Engineering &amp; Automation Services
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Every system we deliver is architected for reliability, clean maintainability, and
            measurable operational speed—from customer-facing apps to internal back-office engines.
          </p>
        </div>

        <div
          id="solutions"
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {servicePillars.map((service) => {
            const Icon = iconMap[service.id] ?? Globe;
            return (
              <article
                key={service.id}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-7 transition-all hover:border-slate-300 hover:shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-[#EE4900] transition-colors group-hover:border-[#EE4900]/30 group-hover:bg-[#EE4900]/5">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs font-medium text-slate-400">
                      {service.tag}
                    </span>
                  </div>

                  <h3 className="font-display mt-5 text-lg font-semibold text-[#232526]">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {service.summary}
                  </p>
                </div>

                <ul className="mt-6 space-y-2 border-t border-slate-100 pt-5">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs font-medium text-slate-700"
                    >
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#EE4900]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
