import {
  ArrowUpRight,
  Check,
  Droplets,
  Flame,
  Gauge,
  Smartphone,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { CORE_SERVICES, type PoolService } from '../data/businessData';
import { SafeImage } from './SafeImage';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

const SERVICE_ICONS: Record<string, typeof Droplets> = {
  'weekly-maintenance': Droplets,
  'equipment-repair': Wrench,
  'variable-speed-pumps': Gauge,
  'heater-service': Flame,
  'smart-automation': Smartphone,
  'acid-wash-draining': Sparkles,
};

function ServiceCard({
  service,
  onSelectService,
  large = false,
}: {
  service: PoolService;
  onSelectService: (serviceTitle: string) => void;
  large?: boolean;
}) {
  const Icon = SERVICE_ICONS[service.id] ?? Wrench;

  return (
    <article className="group bg-white border border-slate-200/90 rounded-xl overflow-hidden flex flex-col transition-colors duration-150 hover:border-[#00A8E8]/60">
      {service.image && (
        <div
          className={`relative overflow-hidden bg-[#0B2545] ${
            large ? 'aspect-[16/9]' : 'aspect-[4/3]'
          }`}
        >
          <SafeImage
            src={service.image}
            alt={service.imageAlt ?? service.title}
            fallbackLabel={service.shortTitle}
            className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        </div>
      )}

      <div className="p-6 sm:p-7 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#0B2545]/6 border border-[#0B2545]/10 flex items-center justify-center shrink-0">
              <Icon className="w-5 h-5 text-[#0082B8]" aria-hidden="true" />
            </div>
            <span className="font-mono text-xs font-semibold text-slate-400 tabular-nums">
              {service.number}.
            </span>
          </div>
          <span className="text-xs font-medium text-slate-500">In-House Specialist</span>
        </div>

        <h3 className="font-display text-xl font-bold text-[#0B2545] tracking-tight leading-snug">
          {service.title}
        </h3>

        <p className="mt-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
          {service.summary}
        </p>

        <ul className="mt-5 space-y-2 text-sm text-slate-700 flex-1">
          {service.highlights.map((bullet) => (
            <li key={bullet} className="flex items-start gap-2.5">
              <Check
                className="w-4 h-4 text-[#00A8E8] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 pt-5 border-t border-slate-100">
          <button
            type="button"
            onClick={() => onSelectService(service.title)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B2545] hover:text-[#0082B8] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A8E8] rounded-sm"
          >
            <span>Request quote for {service.shortTitle}</span>
            <ArrowUpRight className="w-4 h-4 text-[#00A8E8]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [maintenance, equipmentRepair, heaterService, smartAutomation, variablePumps, acidWash] =
    CORE_SERVICES;

  return (
    <section id="services" className="py-20 sm:py-24 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-[#0082B8] tracking-normal mb-2">
            Core In-House Services
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B2545] tracking-tight leading-tight">
            Six Residential Pool Specialties Backed by Licensed Technicians.
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            We focus exclusively on the maintenance, diagnostics, equipment upgrades, heating,
            automation, and water-restoration work our technicians handle directly in-house—never
            overpromising structural construction we don&apos;t perform.
          </p>
        </div>

        {/* Row 1: Primary Maintenance & Equipment Repair (Photo-Led 2-Column Showcase) */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ServiceCard
            service={maintenance}
            onSelectService={onSelectService}
            large
          />
          <ServiceCard
            service={equipmentRepair}
            onSelectService={onSelectService}
            large
          />
        </div>

        {/* Row 2: Heating & Smart Automation (Photo-Led 2-Column Showcase) */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ServiceCard service={heaterService} onSelectService={onSelectService} large />
          <ServiceCard service={smartAutomation} onSelectService={onSelectService} large />
        </div>

        {/* Row 3: Energy-Star Variable-Speed Upgrades & Acid Washing / Pool Draining */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ServiceCard service={variablePumps} onSelectService={onSelectService} />
          <ServiceCard service={acidWash} onSelectService={onSelectService} />
        </div>
      </div>
    </section>
  );
}
