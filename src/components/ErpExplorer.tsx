import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  ERPNEXT_DATA,
  IMAGES,
  SAP_B1_DATA,
  SAP_S4HANA_DATA,
} from '../data/starItData';
import { SafeImage } from './SafeImage';

interface ErpExplorerProps {
  onConsult: (topic: string) => void;
}

type PlatformKey = 'erpnext' | 'sap-b1' | 's4-hana';

const TABS: { key: PlatformKey; label: string; meta: string }[] = [
  { key: 'erpnext', label: 'ERPNext', meta: 'Open Source' },
  { key: 'sap-b1', label: 'SAP Business One', meta: 'SMB Suite' },
  { key: 's4-hana', label: 'SAP S/4 HANA Cloud', meta: 'GROW & RISE' },
];

export function ErpExplorer({ onConsult }: ErpExplorerProps) {
  const [activeTab, setActiveTab] = useState<PlatformKey>('erpnext');

  return (
    <section id="solutions" className="bg-[#F8FAFC] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#1D4ED8] tracking-wide mb-3">
              Enterprise Resource Planning Solutions
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-tight">
              Three proven ERP platforms, tailored to your scale and budget.
            </h2>
          </div>

          {/* Interactive segmented tab selector */}
          <div
            role="tablist"
            aria-label="ERP platforms"
            className="inline-flex flex-wrap sm:flex-nowrap items-center gap-1 p-1 bg-slate-200/75 rounded-lg self-start lg:self-auto"
          >
            {TABS.map((tab) => {
              const selected = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.key)}
                  className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1D4ED8] ${
                    selected
                      ? 'bg-white text-slate-950 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* ERPNext Panel */}
        {activeTab === 'erpnext' && (
          <div role="tabpanel" className="space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-6 bg-white border border-slate-200 rounded-lg p-7 sm:p-9 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium text-slate-500 mb-3">
                    Open-Source ERP · Zero Licensing Fees · Cloud or On-Premise
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight leading-snug">
                    {ERPNEXT_DATA.headline}
                  </h3>
                  <p className="mt-4 text-[15px] text-slate-600 leading-relaxed">
                    {ERPNEXT_DATA.summary}
                  </p>

                  <div className="mt-7 pt-6 border-t border-slate-200 grid grid-cols-2 gap-6">
                    <div>
                      <p className="font-mono tabular-nums text-2xl font-semibold text-slate-900">
                        Up to 75%
                      </p>
                      <p className="text-xs text-slate-500 mt-1">
                        Lower implementation cost vs. legacy suites
                      </p>
                    </div>
                    <div>
                      <p className="font-mono tabular-nums text-2xl font-semibold text-slate-900">
                        13 Modules
                      </p>
                      <p className="text-xs text-slate-500 mt-1">
                        Connected end-to-end with unlimited users
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => onConsult('ERPNext Implementation')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0F172A] hover:bg-[#1D4ED8] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Request ERPNext Walkthrough
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6 rounded-lg overflow-hidden border border-slate-200 min-h-[280px]">
                <SafeImage
                  src={IMAGES.erpNext}
                  alt="Modern executive workspace reviewing integrated ERPNext operations and financial dashboards"
                  className="w-full h-full lg:h-full object-cover"
                  containerClassName="w-full h-full min-h-[280px]"
                />
              </div>
            </div>

            {/* Modules list */}
            <div>
              <h4 className="font-display text-lg font-semibold text-slate-900 mb-5">
                Integrated Business Modules
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 border-t border-l border-slate-200 bg-white">
                {ERPNEXT_DATA.modules.map((mod) => (
                  <div
                    key={mod}
                    className="px-4 py-3.5 border-r border-b border-slate-200 text-sm text-slate-800 font-medium"
                  >
                    {mod}
                  </div>
                ))}
              </div>
            </div>

            {/* Advantages */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8 pt-4">
              {ERPNEXT_DATA.advantages.map((item, idx) => (
                <div key={item.title} className="pt-5 border-t border-slate-300">
                  <span className="font-mono tabular-nums text-xs text-slate-500">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  <h4 className="mt-1.5 font-display text-base font-semibold text-slate-900">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SAP Business One Panel */}
        {activeTab === 'sap-b1' && (
          <div role="tabpanel" className="space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-6 bg-white border border-slate-200 rounded-lg p-7 sm:p-9 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium text-slate-500 mb-3">
                    SAP Business One · 10.0 Browser · HANA · Cloud
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight leading-snug">
                    {SAP_B1_DATA.headline}
                  </h3>
                  <p className="mt-4 text-[15px] text-slate-600 leading-relaxed">
                    {SAP_B1_DATA.summary}
                  </p>

                  <div className="mt-7 pt-6 border-t border-slate-200 grid grid-cols-2 gap-6">
                    <div>
                      <p className="font-mono tabular-nums text-2xl font-semibold text-slate-900">
                        14 Modules
                      </p>
                      <p className="text-xs text-slate-500 mt-1">
                        Single database from CRM &amp; A/R to MRP &amp; HR
                      </p>
                    </div>
                    <div>
                      <p className="font-mono tabular-nums text-2xl font-semibold text-slate-900">
                        24/7 Support
                      </p>
                      <p className="text-xs text-slate-500 mt-1">
                        Stage-wise rollout &amp; dedicated assistance
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => onConsult('SAP Business One')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0F172A] hover:bg-[#1D4ED8] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Discuss SAP Business One
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6 rounded-lg overflow-hidden border border-slate-200 min-h-[280px]">
                <SafeImage
                  src={IMAGES.sapCloud}
                  alt="Enterprise server and cloud infrastructure supporting SAP Business One HANA deployments"
                  className="w-full h-full lg:h-full object-cover"
                  containerClassName="w-full h-full min-h-[280px]"
                />
              </div>
            </div>

            <div>
              <h4 className="font-display text-lg font-semibold text-slate-900 mb-5">
                Core Functional Coverage
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 border-t border-l border-slate-200 bg-white">
                {SAP_B1_DATA.modules.map((mod) => (
                  <div
                    key={mod}
                    className="px-4 py-3.5 border-r border-b border-slate-200 text-sm text-slate-800 font-medium"
                  >
                    {mod}
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8 pt-4">
              {SAP_B1_DATA.editions.map((edition, idx) => (
                <div key={edition.title} className="pt-5 border-t border-slate-300">
                  <span className="font-mono tabular-nums text-xs text-slate-500">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  <h4 className="mt-1.5 font-display text-base font-semibold text-slate-900">
                    {edition.title}
                  </h4>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {edition.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SAP S/4 HANA Cloud Panel */}
        {activeTab === 's4-hana' && (
          <div role="tabpanel" className="space-y-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-7 sm:p-9 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium text-slate-500 mb-3">
                    SAP S/4 HANA Cloud · Public &amp; Private Editions
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight leading-snug">
                    {SAP_S4HANA_DATA.headline}
                  </h3>
                  <p className="mt-4 text-[15px] text-slate-600 leading-relaxed">
                    {SAP_S4HANA_DATA.summary}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {SAP_S4HANA_DATA.strengths.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <Check
                          className="w-4 h-4 text-[#1D4ED8] mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => onConsult('SAP S/4 HANA Cloud (GROW / RISE)')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0F172A] hover:bg-[#1D4ED8] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Compare GROW vs. RISE for Your Team
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-lg overflow-hidden border border-slate-200 min-h-[280px]">
                <SafeImage
                  src={IMAGES.sapCloud}
                  alt="High-reliability enterprise cloud data center architecture for SAP S/4 HANA"
                  className="w-full h-full lg:h-full object-cover"
                  containerClassName="w-full h-full min-h-[280px]"
                />
              </div>
            </div>

            {/* Clean GROW vs. RISE comparison table */}
            <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[640px]">
                  <thead>
                    <tr className="bg-[#0F172A] text-white">
                      <th className="py-4 px-5 text-xs font-semibold tracking-wide w-1/4">
                        Dimension
                      </th>
                      <th className="py-4 px-5 text-sm font-semibold w-[37.5%]">
                        GROW with SAP · Public Cloud
                      </th>
                      <th className="py-4 px-5 text-sm font-semibold w-[37.5%]">
                        RISE with SAP · Private Cloud
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {SAP_S4HANA_DATA.comparisonRows.map((row) => (
                      <tr key={row.aspect} className="align-top">
                        <td className="py-4 px-5 text-sm font-semibold text-slate-900 bg-slate-50">
                          {row.aspect}
                        </td>
                        <td className="py-4 px-5 text-sm text-slate-700 leading-relaxed">
                          {row.grow}
                        </td>
                        <td className="py-4 px-5 text-sm text-slate-700 leading-relaxed">
                          {row.rise}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="px-5 py-4 bg-slate-50 border-t border-slate-200">
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {SAP_S4HANA_DATA.correctionNote}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
