import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { COMPANY } from '../data/starItData';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  onConsult: (topic?: string) => void;
}

const NAV_LINKS = [
  { label: 'Solutions', href: '#solutions' },
  { label: 'BRD Advisory', href: '#advisory' },
  { label: 'Training', href: '#training' },
  { label: 'Staffing', href: '#staffing' },
  { label: 'Leadership', href: '#leadership' },
];

export function Header({ onConsult }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          className="flex items-center gap-2.5 text-slate-900 font-display text-[15px] sm:text-[17px] font-bold tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] rounded-sm"
        >
          <BrandMark className="w-7 h-7 shrink-0" variant="dark" />
          <span>{COMPANY.name}</span>
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-slate-950 transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-slate-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="hidden lg:flex items-center shrink-0">
          <button
            type="button"
            onClick={() => onConsult('General Consultation')}
            className="px-4 py-2 text-sm font-semibold text-white bg-[#0F172A] hover:bg-[#1D4ED8] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            Book Consultation
          </button>
        </div>

        {/* Mobile / tablet menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="lg:hidden p-2 -mr-2 text-slate-700 hover:text-slate-950 rounded-md cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1D4ED8]"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-5 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-2.5 text-sm font-medium text-slate-700 hover:text-slate-950 border-b border-slate-100 last:border-b-0"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onConsult('General Consultation');
              }}
              className="mt-3 w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#0F172A] hover:bg-[#1D4ED8] rounded-md transition-colors cursor-pointer"
            >
              Book Consultation
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
