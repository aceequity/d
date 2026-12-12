import { ArrowRight, CreditCard, Landmark, Phone, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO, SITE_IMAGES } from '../data/businessData';
import { SafeImage } from './SafeImage';

const TRUST_SIGNALS = [
  {
    icon: ShieldCheck,
    title: 'Licensed, Bonded & Insured',
    detail: `Arizona Registrar of Contractors · ${BUSINESS_INFO.rocNumber}`,
  },
  {
    icon: Landmark,
    title: 'Financing Available',
    detail: 'Flexible options for pumps, heaters & automation upgrades',
  },
  {
    icon: CreditCard,
    title: 'All Major Cards Accepted',
    detail: 'Visa, Mastercard, Discover & American Express accepted',
  },
] as const;

export function Hero() {
  return (
    <section id="top" className="relative bg-[#0B2545] text-white overflow-hidden">
      {/* Full-bleed Arizona resort oasis pool photography with measured contrast scrim */}
      <div className="absolute inset-0">
        <SafeImage
          src={SITE_IMAGES.heroPool}
          alt="Crystal-clear residential swimming pool in Glendale Arizona at golden hour surrounded by cool travertine stone and desert mountains"
          loading="eager"
          fallbackLabel="Pelican Bay Pools — Glendale, AZ"
          className="w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#071930]/95 via-[#0B2545]/82 to-[#0B2545]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#071930]/90 via-transparent to-[#071930]/25"
        />
      </div>

      {/* Foreground Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-14 sm:pt-24 sm:pb-20 lg:pt-28 lg:pb-24">
        <div className="max-w-3xl">
          {/* Unboxed typographic credentials kicker (Zero-pill discipline) */}
          <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-medium text-sky-200/95 tracking-wide mb-6">
            <span>Glendale &amp; Greater Phoenix Valley</span>
            <span aria-hidden="true" className="text-[#00A8E8]">·</span>
            <span>Founded {BUSINESS_INFO.foundedYear}</span>
            <span aria-hidden="true" className="text-[#00A8E8]">·</span>
            <span className="font-mono tabular-nums">{BUSINESS_INFO.rocNumber}</span>
            <span aria-hidden="true" className="text-[#00A8E8]">·</span>
            <span>BBB {BUSINESS_INFO.ratings.bbbRating} Rating</span>
          </p>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.08] text-white max-w-3xl">
            Clear Water and Dependable Pool Equipment Repair in Glendale.
          </h1>

          <p className="mt-6 text-base sm:text-lg text-slate-200/95 leading-relaxed max-w-2xl">
            Family-run since {BUSINESS_INFO.foundedYear} with over 25+ years of industry expertise.
            From weekly water chemistry to ENERGY STAR® variable-speed pumps, heaters, and smart
            automation, Pelican Bay Pools keeps Valley backyards swim-ready year-round.
          </p>

          {/* Dual CTAs: 1 clear primary high-contrast action + 1 direct click-to-call secondary */}
          <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4">
            <a
              href="#estimate"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#071930] bg-[#00A8E8] hover:bg-[#38BDF8] transition-colors duration-150 rounded-lg shadow-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B2545] focus-visible:ring-[#00A8E8]"
            >
              <span>Request Free Estimate</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-white/10 hover:bg-white/18 border border-white/25 backdrop-blur-xs transition-colors duration-150 rounded-lg whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B2545] focus-visible:ring-white"
            >
              <Phone className="w-4 h-4 text-[#00A8E8]" aria-hidden="true" />
              <span>Call {BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>

        {/* Full-Width Trust Strip Anchored Below Hero Copy */}
        <div className="mt-14 lg:mt-16 pt-8 border-t border-white/15 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10">
          {TRUST_SIGNALS.map((signal) => {
            const Icon = signal.icon;
            return (
              <div key={signal.title} className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-[#00A8E8]" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white leading-snug">
                    {signal.title}
                  </p>
                  <p className="mt-0.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {signal.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
