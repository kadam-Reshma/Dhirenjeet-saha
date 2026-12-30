import { ArrowRight, Check } from 'lucide-react';
import { BRD_DATA, IMAGES } from '../data/starItData';
import { SafeImage } from './SafeImage';

interface AdvisorySectionProps {
  onConsult: (topic: string) => void;
}

export function AdvisorySection({ onConsult }: AdvisorySectionProps) {
  return (
    <section id="advisory" className="bg-[#0B1220] text-white border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-24">
        {/* Top split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-blue-300 tracking-wide mb-3">
                Business Requirement Document (BRD) Advisory
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
                Make the right ERP decision before you invest.
              </h2>
              <p className="mt-5 text-[15px] sm:text-base text-slate-300 leading-relaxed">
                Don&apos;t select an ERP because of a software demo. Select one because it fits
                your business requirements. We first map your workflows, reporting needs, and
                growth targets—then deliver a vendor-neutral BRD so management can evaluate
                options objectively.
              </p>

              <ul className="mt-7 space-y-2.5">
                {BRD_DATA.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <Check
                      className="w-4 h-4 text-blue-400 mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-9">
              <button
                type="button"
                onClick={() => onConsult('BRD Preparation & ERP Advisory')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-md transition-colors whitespace-nowrap cursor-pointer"
              >
                Start a BRD Assessment
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-lg overflow-hidden border border-slate-800 min-h-[280px]">
            <SafeImage
              src={IMAGES.advisory}
              alt="Executive strategy studio where ERP advisory and BRD workshops are conducted"
              className="w-full h-full lg:h-full object-cover"
              containerClassName="w-full h-full min-h-[280px]"
            />
          </div>
        </div>

        {/* 6-step process rail */}
        <div className="mt-16 pt-12 border-t border-slate-800">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <h3 className="font-display text-xl font-bold text-white tracking-tight">
              Our 6-Step Advisory Approach
            </h3>
            <p className="text-xs text-slate-400">
              Neutral evaluation across {BRD_DATA.platformsEvaluated.join(' · ')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 border-t border-l border-slate-800">
            {BRD_DATA.steps.map((step) => (
              <div
                key={step.number}
                className="p-5 border-r border-b border-slate-800 bg-[#0F172A]/60"
              >
                <span className="font-mono tabular-nums text-xs text-blue-300 block mb-2">
                  {step.number}.
                </span>
                <h4 className="font-display text-base font-semibold text-white">{step.label}</h4>
                <p className="mt-2 text-xs text-slate-300 leading-relaxed">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Who can benefit */}
        <div className="mt-14 pt-12 border-t border-slate-800">
          <h3 className="font-display text-xl font-bold text-white tracking-tight mb-7">
            Who Benefits Most from BRD Preparation
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {BRD_DATA.beneficiaries.map((item) => (
              <div key={item.title} className="pt-4 border-t border-slate-700">
                <h4 className="font-display text-sm font-semibold text-white leading-snug">
                  {item.title}
                </h4>
                <p className="mt-2 text-xs text-slate-300 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
