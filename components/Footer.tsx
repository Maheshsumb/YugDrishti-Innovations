import Link from "next/link";
import Image from "next/image";
import { brandConfig } from "@/brand.config";
import { servicePillars } from "@/lib/site-data";

export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-[#181A1B] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand & Registered Address */}
          <div className="md:col-span-5">
            <Link href="/" className="inline-block">
              <Image
                src={brandConfig.assets.headerWhitePng}
                alt={brandConfig.legalName}
                width={200}
                height={50}
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              {brandConfig.description}
            </p>
            <div className="mt-5 text-xs leading-relaxed text-slate-400">
              <p className="font-semibold text-slate-200">{brandConfig.legalName}</p>
              <p className="mt-1">{brandConfig.address.full}</p>
              <p className="mt-1">
                Email:{" "}
                <a
                  href={`mailto:${brandConfig.contact.email}`}
                  className="text-slate-300 hover:text-white"
                >
                  {brandConfig.contact.email}
                </a>{" "}
                • Phone:{" "}
                <a
                  href={brandConfig.contact.phoneHref}
                  className="text-slate-300 hover:text-white"
                >
                  {brandConfig.contact.phone}
                </a>
              </p>
            </div>
          </div>

          {/* Services Quick Links */}
          <div className="md:col-span-4">
            <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-white">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {servicePillars.map((service) => (
                <li key={service.id}>
                  <Link
                    href="/#services"
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Legal */}
          <div className="md:col-span-3">
            <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-white">
              Company &amp; Legal
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/#about" className="text-slate-400 transition-colors hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/#process"
                  className="text-slate-400 transition-colors hover:text-white"
                >
                  Engineering Process
                </Link>
              </li>
              <li>
                <Link
                  href="/#contact"
                  className="text-slate-400 transition-colors hover:text-white"
                >
                  Contact &amp; Verification
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="text-slate-400 transition-colors hover:text-white"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-of-service"
                  className="text-slate-400 transition-colors hover:text-white"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-800 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>{brandConfig.copyright}</p>
          <p>Pune, Maharashtra, India • Registered MSME</p>
        </div>
      </div>
    </footer>
  );
}
