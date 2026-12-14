import { processSteps } from "@/lib/site-data";

export function ProcessSection() {
  return (
    <section id="process" className="border-b border-slate-200 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#EE4900]">
            How We Work
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#232526] sm:text-4xl">
            From Blueprint to Production
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            A disciplined, four-stage delivery model designed to eliminate ambiguity and ship
            production software on schedule.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((item) => (
            <div
              key={item.step}
              className="relative rounded-xl border border-slate-200 bg-slate-50/40 p-6"
            >
              <span className="inline-flex items-center rounded-md border border-[#EE4900]/20 bg-[#EE4900]/5 px-2.5 py-1 font-mono text-xs font-semibold text-[#EE4900]">
                STEP {item.step}
              </span>
              <h3 className="font-display mt-4 text-base font-semibold text-[#232526]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
