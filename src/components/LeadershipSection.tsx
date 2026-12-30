import { LEADERS } from '../data/starItData';

export function LeadershipSection() {
  return (
    <section id="leadership" className="bg-[#F8FAFC] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-24">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold text-[#1D4ED8] tracking-wide mb-3">
            Leadership Team
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-tight">
            Decades of hands-on SAP, ERP, and global delivery experience.
          </h2>
          <p className="mt-4 text-[15px] sm:text-base text-slate-600 leading-relaxed">
            Our leadership combines enterprise architecture depth, operational discipline, and
            international project execution across manufacturing, engineering, chemicals, and
            technology sectors.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {LEADERS.map((leader) => (
            <article
              key={leader.name}
              className="p-7 bg-white border border-slate-200 rounded-lg flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-4 mb-6 pb-5 border-b border-slate-100">
                  <div
                    aria-hidden="true"
                    className="w-12 h-12 rounded-md bg-[#0F172A] text-white font-display font-bold text-base flex items-center justify-center shrink-0 tracking-tight"
                  >
                    {leader.initials}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-bold text-slate-900 leading-snug">
                      {leader.name}
                    </h3>
                    <p className="text-xs text-slate-600 mt-0.5">
                      <span>{leader.role}</span>
                      <span aria-hidden="true" className="mx-1.5 text-slate-300">
                        ·
                      </span>
                      <span className="text-[#1D4ED8] font-medium">{leader.experienceBadge}</span>
                    </p>
                  </div>
                </div>

                <p className="text-xs font-semibold text-slate-500 mb-3">{leader.focus}</p>

                <div className="space-y-3">
                  {leader.bio.map((paragraph) => (
                    <p key={paragraph} className="text-sm text-slate-600 leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              {leader.footprint && (
                <div className="mt-6 pt-4 border-t border-slate-200">
                  <p className="text-xs font-semibold text-slate-800 mb-1">
                    International Delivery Footprint
                  </p>
                  <p className="text-xs text-slate-500 leading-relaxed">{leader.footprint}</p>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
