import { Award, CheckCircle2, Handshake, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO, SITE_IMAGES } from '../data/businessData';
import { SafeImage } from './SafeImage';

const PILLARS = [
  {
    icon: Award,
    title: 'Over 25+ Years of Hands-On Pool Expertise',
    description:
      'Founded in 2008, our family-run team brings over 25+ years of residential water chemistry, hydraulics, and equipment diagnostics to every Glendale and Phoenix backyard.',
  },
  {
    icon: ShieldCheck,
    title: `Licensed, Bonded & Insured (${BUSINESS_INFO.rocNumber})`,
    description:
      'We maintain an A+ Better Business Bureau record and full Arizona Registrar of Contractors licensing—giving homeowners real accountability on every pump, heater, and electrical repair.',
  },
  {
    icon: Handshake,
    title: 'Honest Scope & Trusted Specialty Referrals',
    description:
      'We stick strictly to what we do best in-house. If your pool ever needs specialty tile descaling or structural remodeling, we connect you with vetted local specialists rather than cutting corners.',
  },
] as const;

export function WhyUsSection() {
  return (
    <section id="why-us" className="py-20 sm:py-24 bg-white border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Column: Narrative & Unified Experience Claim */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-sm font-semibold text-[#0082B8] mb-2">
                Why Valley Homeowners Choose Pelican Bay Pools
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B2545] tracking-tight leading-tight">
                {BUSINESS_INFO.unifiedClaim}
              </h2>
              <p className="mt-5 text-base text-slate-600 leading-relaxed max-w-2xl">
                A pool can look clear on the surface while unbalanced pH, failing circulation, or
                worn pump seals quietly damage surfaces and irritate eyes and skin. We combine
                dependable weekly care with accurate equipment repair so your water stays healthy
                and your monthly electric bill stays under control.
              </p>

              <div className="mt-9 space-y-6">
                {PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.title}
                      className="flex items-start gap-4 pt-6 border-t border-slate-100 first:pt-0 first:border-t-0"
                    >
                      <div className="w-10 h-10 rounded-lg bg-[#0B2545] flex items-center justify-center shrink-0 mt-0.5">
                        <Icon className="w-5 h-5 text-[#00A8E8]" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-bold text-[#0B2545] leading-snug">
                          {pillar.title}
                        </h3>
                        <p className="mt-1.5 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Key Quantified Business Credentials Strip */}
            <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-3 gap-6">
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#0B2545] tabular-nums">
                  2008
                </p>
                <p className="mt-1 text-xs sm:text-sm text-slate-600">
                  Family-Run Since
                </p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#0B2545] tabular-nums">
                  25+ Yrs
                </p>
                <p className="mt-1 text-xs sm:text-sm text-slate-600">
                  Industry Expertise
                </p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#0B2545] tabular-nums">
                  BBB {BUSINESS_INFO.ratings.bbbRating}
                </p>
                <p className="mt-1 text-xs sm:text-sm text-slate-600">
                  Clean Record
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Stretched Visual Panel */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 min-h-[360px] rounded-xl overflow-hidden bg-[#0B2545]">
              <SafeImage
                src={SITE_IMAGES.heroPool}
                alt="Sunlit Arizona backyard swimming pool with crystal-clear water and cool travertine decking maintained by Pelican Bay Pools"
                fallbackLabel="Glendale & Northwest Valley Pool Care"
                className="w-full h-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#071930]/95 via-[#071930]/65 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <p className="text-xs font-mono text-sky-300 tracking-wide">
                  {BUSINESS_INFO.rocNumber} · GLENDALE, AZ
                </p>
                <p className="mt-1.5 font-display text-lg font-bold leading-snug">
                  Chlorine &amp; Saltwater Pools Serviced Across the Northwest Valley
                </p>
                <p className="mt-2 flex items-center gap-2 text-xs text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-[#00A8E8] shrink-0" aria-hidden="true" />
                  <span>Free on-site estimates with transparent upfront pricing</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
