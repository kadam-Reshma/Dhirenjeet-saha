import { ArrowRight } from 'lucide-react';
import { IMAGES, STAFFING_DATA } from '../data/starItData';
import { SafeImage } from './SafeImage';

interface StaffingSectionProps {
  onConsult: (topic: string) => void;
}

export function StaffingSection({ onConsult }: StaffingSectionProps) {
  return (
    <section id="staffing" className="bg-[#F8FAFC] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-[#1D4ED8] tracking-wide mb-3">
                Staffing &amp; Outsourced Payroll Services
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-tight">
                Precision IT recruitment, contract staffing, and payroll management.
              </h2>
              <p className="mt-5 text-[15px] sm:text-base text-slate-600 leading-relaxed">
                Finding the right specialist for the right project takes precision and speed.
                Star IT Consultancy Services acts as your trusted partner for headhunting,
                executive search, contractual deployment, and outsourced payroll—so your team stays
                focused on core operations.
              </p>

              <div className="mt-8 space-y-5">
                {STAFFING_DATA.benefits.map((benefit, idx) => (
                  <div key={benefit.title} className="pt-4 border-t border-slate-300">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono tabular-nums text-xs text-slate-500">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      <h3 className="font-display text-base font-semibold text-slate-900">
                        {benefit.title}
                      </h3>
                    </div>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-9">
              <button
                type="button"
                onClick={() => onConsult('Staffing & Outsourced Payroll')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0F172A] hover:bg-[#1D4ED8] rounded-md transition-colors whitespace-nowrap cursor-pointer"
              >
                Discuss Hiring Requirements
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-lg overflow-hidden border border-slate-200 min-h-[280px]">
            <SafeImage
              src={IMAGES.staffing}
              alt="Executive business leaders discussing strategic recruitment and workforce planning in a modern sunlit office"
              className="w-full h-full lg:h-full object-cover"
              containerClassName="w-full h-full min-h-[280px]"
            />
          </div>
        </div>

        {/* Clean 3-column directory */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 border-t border-l border-slate-200 bg-white">
          <div className="p-7 border-r border-b border-slate-200">
            <h3 className="font-display text-base font-bold text-slate-900 mb-4">
              Focused CoPlacing
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-700">
              {STAFFING_DATA.coPlacing.map((item) => (
                <li key={item} className="pb-2.5 border-b border-slate-100 last:border-b-0 last:pb-0">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="p-7 border-r border-b border-slate-200">
            <h3 className="font-display text-base font-bold text-slate-900 mb-4">
              Services Delivered
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-700">
              {STAFFING_DATA.services.map((item) => (
                <li key={item} className="pb-2.5 border-b border-slate-100 last:border-b-0 last:pb-0">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="p-7 border-r border-b border-slate-200">
            <h3 className="font-display text-base font-bold text-slate-900 mb-4">
              Industry Segments Catered To
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-700">
              {STAFFING_DATA.segments.map((item) => (
                <li key={item} className="pb-2.5 border-b border-slate-100 last:border-b-0 last:pb-0">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
