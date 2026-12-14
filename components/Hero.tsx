import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { brandConfig } from "@/brand.config";
import { trustBadges } from "@/lib/site-data";
import { HeroEmblem } from "@/components/HeroEmblem";

export function Hero() {
  return (
    <section className="relative overflow-x-clip bg-gradient-to-b from-white via-white to-slate-50/50">
      {/* Subtle architectural grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_70%,transparent_100%)]"
      />

      {/* 70% right-side watermark emblem behind text */}
      <HeroEmblem />

      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-24 lg:px-8 lg:pt-20 lg:pb-28">
        <div className="max-w-3xl">
          <h1 className="font-display text-4xl font-bold tracking-tight text-[#232526] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
            End-to-End Digital Engineering{" "}
            <span className="bg-gradient-to-r from-[#EE4900] via-[#F55500] to-[#FA8A10] bg-clip-text text-transparent">
              Built for What’s Next.
            </span>
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-slate-600 sm:text-xl">
            {brandConfig.legalName} partners with ambitious businesses to architect and ship
            scalable web platforms, native &amp; cross-platform mobile apps, custom enterprise
            software, tailored CRMs, and intelligent workflow automation.
          </p>

          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#EE4900] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#D64000] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EE4900] focus-visible:ring-offset-2"
            >
              Discuss Your Project
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/#services"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-[#232526] transition-colors hover:border-slate-300 hover:bg-slate-50"
            >
              Explore Services
            </Link>
          </div>
        </div>

        {/* Trust Strip */}
        <div className="mt-16 border-t border-slate-200/80 pt-8">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
            {trustBadges.map((badge, idx) => (
              <div key={badge} className="flex items-center gap-2.5 text-sm font-medium text-slate-700">
                {idx === trustBadges.length - 1 ? (
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#EE4900]" />
                ) : (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#EE4900]" />
                )}
                <span>{badge}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
