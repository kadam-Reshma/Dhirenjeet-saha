import { ArrowRight } from 'lucide-react';
import { COMPANY, IMAGES, KEY_METRICS } from '../data/starItData';
import { SafeImage } from './SafeImage';

interface HeroProps {
  onConsult: (topic?: string) => void;
}

export function Hero({ onConsult }: HeroProps) {
  return (
    <section id="top" className="relative bg-[#0B1220] text-white overflow-hidden">
      {/* Full-bleed architectural hero background with measured contrast scrim */}
      <div className="relative min-h-[540px] lg:min-h-[620px] flex items-center">
        <div className="absolute inset-0">
          <SafeImage
            src={IMAGES.hero}
            alt="Star IT Consultancy Services modern glass-walled corporate headquarters and executive boardroom"
            loading="eager"
            className="w-full h-full object-cover object-center"
            containerClassName="w-full h-full"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0B1220]/95 via-[#0B1220]/82 to-[#0B1220]/35"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0B1220] via-transparent to-[#0B1220]/30"
            aria-hidden="true"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-24 w-full">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-blue-300 tracking-wide mb-5">
              Established {COMPANY.established} · Pune · Mumbai · Delhi NCR · Chennai · Kerala
            </p>

            <h1 className="font-display font-bold tracking-tight text-white leading-[1.1] text-[clamp(2.25rem,4.3vw,3.85rem)]">
              Enterprise ERP built around how your business actually operates.
            </h1>

            <p className="mt-6 text-base sm:text-lg text-slate-200 leading-relaxed max-w-[60ch]">
              Star IT Consultancy Services delivers end-to-end ERPNext, SAP Business One, and
              SAP S/4 HANA Cloud implementations—paired with neutral BRD advisory, SAP &amp; Oracle
              training, and specialized IT staffing.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => onConsult('General Consultation')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
              >
                Schedule Discovery Call
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="#solutions"
                className="inline-flex items-center text-sm font-medium text-slate-100 hover:text-white border-b border-slate-400 hover:border-white pb-1 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400"
              >
                Explore ERP Platforms
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width 4-column proof KPI strip below hero */}
      <div className="relative border-t border-slate-800/90 bg-[#0B1220]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-800/90">
            {KEY_METRICS.map((metric) => (
              <div key={metric.unit} className="py-7 sm:px-6 first:sm:pl-0 last:sm:pr-0">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono tabular-nums text-3xl sm:text-4xl font-semibold text-white tracking-tight">
                    {metric.value}
                  </span>
                  <span className="text-sm font-medium text-blue-300">{metric.unit}</span>
                </div>
                <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {metric.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
