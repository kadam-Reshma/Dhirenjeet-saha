import { useState } from 'react';
import { CLIENTS, TESTIMONIALS } from '../data/starItData';

function ClientLogoTile({ name, logo }: { name: string; logo: string }) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      title={name}
      className="p-5 sm:p-6 border-r border-b border-slate-200 flex items-center justify-center bg-white hover:bg-[#F8FAFC] transition-colors duration-150 h-28 sm:h-32"
    >
      {failed ? (
        <span className="font-display text-sm font-semibold text-slate-900 text-center leading-snug">
          {name}
        </span>
      ) : (
        <img
          src={logo}
          alt={name}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="max-h-16 sm:max-h-20 max-w-full w-auto h-auto object-contain select-none"
        />
      )}
    </div>
  );
}

export function ClientsAndStories() {
  const [showAll, setShowAll] = useState(false);
  const visibleStories = showAll ? TESTIMONIALS : TESTIMONIALS.slice(0, 3);

  return (
    <section id="clients" className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-24">
        {/* Clients Logo Wall */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#1D4ED8] tracking-wide mb-3">
                Trusted by Growing Enterprises
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-tight">
                Organizations partnered with Star IT CS across industries.
              </h2>
            </div>
            <p className="font-mono tabular-nums text-xs text-slate-500">
              100+ Happy Clients · Representative Roster
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 border-t border-l border-slate-200">
            {CLIENTS.map((client) => (
              <ClientLogoTile key={client.name} name={client.name} logo={client.logo} />
            ))}
          </div>
        </div>

        {/* Student Testimonials */}
        <div className="mt-20 pt-16 border-t border-slate-200">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold text-[#1D4ED8] tracking-wide mb-3">
                Alumni &amp; Learner Feedback
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                What trained professionals say about Star IT CS.
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="text-sm font-semibold text-[#1D4ED8] hover:text-[#1E40AF] border-b border-[#1D4ED8]/40 hover:border-[#1E40AF] pb-0.5 self-start sm:self-auto whitespace-nowrap cursor-pointer"
            >
              {showAll ? 'Show fewer stories' : `View all ${TESTIMONIALS.length} stories`}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {visibleStories.map((story) => (
              <blockquote
                key={story.name}
                className="p-6 bg-[#F8FAFC] border border-slate-200 rounded-lg flex flex-col justify-between"
              >
                <div>
                  <p className="text-sm text-slate-800 leading-relaxed">
                    &ldquo;{story.quote}&rdquo;
                  </p>
                  {story.translation && (
                    <p className="mt-3 pt-3 border-t border-slate-200 text-xs text-slate-600 leading-relaxed italic">
                      English translation ({story.language}): &ldquo;{story.translation}&rdquo;
                    </p>
                  )}
                </div>

                <footer className="mt-5 pt-4 border-t border-slate-200 text-xs text-slate-600">
                  <span className="font-semibold text-slate-900">{story.name}</span>
                  <span aria-hidden="true" className="mx-1.5 text-slate-400">
                    ·
                  </span>
                  <span>{story.city}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
