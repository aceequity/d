import { useState } from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { BUSINESS_INFO, SERVICE_AREAS } from '../data/businessData';

interface ServiceAreasSectionProps {
  onSelectCity: (cityName: string) => void;
}

export function ServiceAreasSection({ onSelectCity }: ServiceAreasSectionProps) {
  const [activeCityName, setActiveCityName] = useState<string>(SERVICE_AREAS[0].name);
  const activeCity =
    SERVICE_AREAS.find((city) => city.name === activeCityName) ?? SERVICE_AREAS[0];

  return (
    <section
      id="service-areas"
      className="py-20 sm:py-24 bg-[#0B2545] text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Coverage Intro & Interactive City Selector */}
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-[#00A8E8] mb-2">
              Greater Phoenix Valley Service Areas
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
              Local Dispatch From Glendale Across 10 Valley Cities.
            </h2>
            <p className="mt-4 text-base text-slate-300 leading-relaxed max-w-2xl">
              Based near 59th Avenue in Glendale, our route and repair technicians serve residential
              homeowners across the Northwest, West, Central, North, and East Valley. Select your
              city below to schedule an estimate.
            </p>

            {/* Interactive Segmented City Buttons */}
            <div
              role="group"
              aria-label="Select a Greater Phoenix Valley city"
              className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5"
            >
              {SERVICE_AREAS.map((city) => {
                const isSelected = city.name === activeCity.name;
                return (
                  <button
                    key={city.name}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveCityName(city.name)}
                    className={`px-3.5 py-2.5 rounded-lg text-sm font-medium text-left transition-colors duration-150 cursor-pointer whitespace-nowrap truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A8E8] ${
                      isSelected
                        ? 'bg-[#00A8E8] text-[#071930] font-semibold'
                        : 'bg-white/6 text-slate-200 border border-white/12 hover:bg-white/12 hover:text-white'
                    }`}
                  >
                    {city.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Selected City Dispatch Detail Card */}
          <div className="lg:col-span-5">
            <div className="rounded-xl bg-[#071930]/80 border border-white/12 p-7 sm:p-8">
              <div className="flex items-center gap-3 text-sky-300 text-xs font-medium">
                <MapPin className="w-4 h-4 text-[#00A8E8] shrink-0" aria-hidden="true" />
                <span>{activeCity.region}</span>
                <span aria-hidden="true">·</span>
                <span>Arizona</span>
              </div>

              <h3 className="mt-3 font-display text-2xl font-bold text-white">
                Pool Service &amp; Repair in {activeCity.name}
              </h3>

              <p className="mt-3 text-sm sm:text-[15px] text-slate-300 leading-relaxed">
                {activeCity.focusNote}
              </p>

              <div className="mt-6 pt-5 border-t border-white/10 text-xs text-slate-400 space-y-1">
                <p className="font-medium text-slate-200">Glendale Office</p>
                <p>{BUSINESS_INFO.fullAddress}</p>
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => onSelectCity(activeCity.name)}
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-3 text-sm font-semibold text-[#071930] bg-[#00A8E8] hover:bg-[#38BDF8] transition-colors duration-150 rounded-lg cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#071930] focus-visible:ring-[#00A8E8]"
                >
                  <span>Request Estimate in {activeCity.name}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
