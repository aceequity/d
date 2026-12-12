import { Mail, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO, CORE_SERVICES, SERVICE_AREAS } from '../data/businessData';
import { BrandMark } from './BrandMark';

export function Footer() {
  return (
    <footer className="bg-[#071930] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand & Credentials */}
          <div className="lg:col-span-4">
            <a href="#top" className="inline-flex items-center gap-2.5 text-white">
              <BrandMark className="w-8 h-8 shrink-0" />
              <span className="font-display text-lg font-bold tracking-tight">
                {BUSINESS_INFO.name}
              </span>
            </a>
            <p className="mt-4 text-sm text-slate-400 leading-relaxed max-w-sm">
              {BUSINESS_INFO.unifiedClaim}. Licensed, bonded, and insured residential pool service
              and equipment repair specialists.
            </p>
            <p className="mt-4 text-xs font-mono text-sky-300">
              {BUSINESS_INFO.rocNumber} · BBB {BUSINESS_INFO.ratings.bbbRating} · Financing Available
            </p>
          </div>

          {/* Core Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">
              Core Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              {CORE_SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="hover:text-white transition-colors duration-150"
                  >
                    {service.shortTitle}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">
              Contact Us
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 hover:text-white transition-colors font-mono tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#00A8E8] shrink-0" aria-hidden="true" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.emailHref}
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#00A8E8] shrink-0" aria-hidden="true" />
                  <span>{BUSINESS_INFO.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#00A8E8] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {BUSINESS_INFO.addressLine1}
                  <br />
                  {BUSINESS_INFO.addressLine2}
                </span>
              </li>
            </ul>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-white">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-white transition-colors">
                  Why Us
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-white transition-colors">
                  Reviews
                </a>
              </li>
              <li>
                <a href="#service-areas" className="hover:text-white transition-colors">
                  Service Areas
                </a>
              </li>
              <li>
                <a href="#estimate" className="hover:text-white transition-colors">
                  Free Estimate
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Service Areas Line */}
        <div className="py-5 border-b border-white/10 text-xs text-slate-400 flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="font-medium text-slate-300 mr-1">Serving:</span>
          {SERVICE_AREAS.map((area, index) => (
            <span key={area.name}>
              {area.name}
              {index < SERVICE_AREAS.length - 1 && (
                <span aria-hidden="true" className="ml-2 text-slate-600">
                  ·
                </span>
              )}
            </span>
          ))}
        </div>

        {/* Updated 2026 Copyright Bar */}
        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-400">
          <p>© {BUSINESS_INFO.copyrightYear} {BUSINESS_INFO.name}. All Rights Reserved.</p>
          <p>Visa · Mastercard · Discover · American Express · Financing Available</p>
        </div>
      </div>
    </footer>
  );
}
