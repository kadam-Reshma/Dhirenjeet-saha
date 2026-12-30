import { CORE_SERVICES, MISSION_VISION } from '../data/starItData';

export function AboutSection() {
  return (
    <section id="about" className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-24">
        {/* Top introduction split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold text-[#1D4ED8] tracking-wide mb-3">
              About Star IT Consultancy Services
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-tight">
              We don&apos;t just install software — we transform business processes.
            </h2>
            <p className="mt-5 text-[15px] sm:text-base text-slate-600 leading-relaxed">
              Established in February 2019, Star IT Consultancy Services is an end-to-end IT
              solutions and consulting partner helping organizations move from fragmented legacy
              tools to structured, integrated, and scalable ERP environments.
            </p>
            <p className="mt-4 text-[15px] sm:text-base text-slate-600 leading-relaxed">
              Our functional and technical consultants align implementation templates with your
              actual workflows—delivering the right solution at the right cost, within the agreed
              timeline, and with lower Total Cost of Ownership.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="p-7 bg-[#F8FAFC] border border-slate-200 rounded-lg">
              <h3 className="font-display text-lg font-semibold text-slate-900">Our Mission</h3>
              <p className="mt-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                {MISSION_VISION.mission}
              </p>
            </div>
            <div className="p-7 bg-[#F8FAFC] border border-slate-200 rounded-lg">
              <h3 className="font-display text-lg font-semibold text-slate-900">Our Vision</h3>
              <p className="mt-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                {MISSION_VISION.vision}
              </p>
            </div>
          </div>
        </div>

        {/* Services at a glance index */}
        <div className="mt-16 pt-12 border-t border-slate-200">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                All Services at a Glance
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Full lifecycle consulting spanning ERP delivery, training, and workforce services.
              </p>
            </div>
            <p className="text-xs font-mono tabular-nums text-slate-500">
              10 Core Practice Areas
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-slate-200">
            {CORE_SERVICES.map((service, index) => (
              <div
                key={service}
                className="p-5 border-r border-b border-slate-200 bg-white hover:bg-slate-50 transition-colors duration-150"
              >
                <span className="font-mono tabular-nums text-xs text-slate-400 block mb-2">
                  {String(index + 1).padStart(2, '0')}.
                </span>
                <p className="text-sm font-medium text-slate-900 leading-snug">{service}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
