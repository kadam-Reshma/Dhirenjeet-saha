import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { IMAGES, TRAINING_DATA } from '../data/starItData';
import { SafeImage } from './SafeImage';

interface TrainingSectionProps {
  onConsult: (topic: string) => void;
}

export function TrainingSection({ onConsult }: TrainingSectionProps) {
  const [track, setTrack] = useState<'sap' | 'oracle'>('sap');
  const activeModules = track === 'sap' ? TRAINING_DATA.sapModules : TRAINING_DATA.oracleModules;

  return (
    <section id="training" className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-24">
        {/* Intro split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 rounded-lg overflow-hidden border border-slate-200 min-h-[280px]">
            <SafeImage
              src={IMAGES.training}
              alt="Senior Indian ERP consultant mentoring young IT professionals during a live corporate training workshop"
              className="w-full h-full lg:h-full object-cover"
              containerClassName="w-full h-full min-h-[280px]"
            />
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-[#1D4ED8] tracking-wide mb-3">
                SAP S/4 HANA · Oracle · SAP Business One · ERPNext Training
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-tight">
                Practical ERP training backed by placement assistance.
              </h2>
              <p className="mt-5 text-[15px] sm:text-base text-slate-600 leading-relaxed">
                Over 1,000 professionals have trained and placed through Star IT Consultancy
                Services in the last 8 years. Every cohort pairs live instructor-led classes with
                hands-on server practice, real-time project scenarios, and interview readiness.
              </p>

              {/* 3-Step Placement Programme */}
              <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 border-t border-l border-slate-200">
                {TRAINING_DATA.steps.map((item) => (
                  <div key={item.step} className="p-4 border-r border-b border-slate-200 bg-[#F8FAFC]">
                    <span className="font-mono tabular-nums text-xs text-[#1D4ED8] font-semibold">
                      Step {item.step}
                    </span>
                    <p className="mt-1 font-display text-sm font-semibold text-slate-900 leading-snug">
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs text-slate-600">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => onConsult('SAP S/4 HANA / Oracle Training')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0F172A] hover:bg-[#1D4ED8] rounded-md transition-colors whitespace-nowrap cursor-pointer"
              >
                Enquire About Upcoming Batches
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Interactive Module Switcher */}
        <div className="mt-16 pt-12 border-t border-slate-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                Available Certification Tracks
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                {track === 'sap'
                  ? '16 functional and technical SAP S/4 HANA modules'
                  : '10 core Oracle Financials, SCM, HCM, and Technical modules'}
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Training curriculum"
              className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start"
            >
              <button
                role="tab"
                type="button"
                aria-selected={track === 'sap'}
                onClick={() => setTrack('sap')}
                className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  track === 'sap'
                    ? 'bg-white text-slate-950 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                SAP S/4 HANA (16)
              </button>
              <button
                role="tab"
                type="button"
                aria-selected={track === 'oracle'}
                onClick={() => setTrack('oracle')}
                className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  track === 'oracle'
                    ? 'bg-white text-slate-950 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Oracle (10)
              </button>
            </div>
          </div>

          <div
            role="tabpanel"
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 border-t border-l border-slate-200 bg-white"
          >
            {activeModules.map((mod) => (
              <div
                key={mod}
                className="px-4 py-3.5 border-r border-b border-slate-200 text-sm font-medium text-slate-800"
              >
                {mod}
              </div>
            ))}
          </div>
        </div>

        {/* Features + 8-stage learning journey */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <h3 className="font-display text-lg font-bold text-slate-900 mb-4">
              Included with Every Cohort
            </h3>
            <ul className="space-y-3">
              {TRAINING_DATA.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <Check className="w-4 h-4 text-[#1D4ED8] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <h3 className="font-display text-lg font-bold text-slate-900 mb-4">
              Your Learning Journey
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-l border-slate-200 bg-[#F8FAFC]">
              {TRAINING_DATA.journey.map((stage, i) => (
                <div key={stage} className="p-4 border-r border-b border-slate-200">
                  <span className="font-mono tabular-nums text-xs text-slate-400 block mb-1">
                    {String(i + 1).padStart(2, '0')}.
                  </span>
                  <span className="text-sm font-medium text-slate-900">{stage}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
