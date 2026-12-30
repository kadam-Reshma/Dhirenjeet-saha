import { COMPANY } from '../data/starItData';
import { BrandMark } from './BrandMark';

const FOOTER_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'ERP Solutions', href: '#solutions' },
  { label: 'BRD Advisory', href: '#advisory' },
  { label: 'Training & Placement', href: '#training' },
  { label: 'Staffing & Payroll', href: '#staffing' },
  { label: 'Clients', href: '#clients' },
  { label: 'Leadership', href: '#leadership' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  return (
    <footer className="bg-[#0B1220] text-slate-300">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          <div className="md:col-span-5">
            <a
              href="#top"
              className="inline-flex items-center gap-2.5 text-white font-display text-lg font-bold tracking-tight"
            >
              <BrandMark className="w-7 h-7 shrink-0" variant="light" />
              <span>{COMPANY.name}</span>
            </a>
            <p className="mt-2 text-xs text-blue-300 tracking-wide">{COMPANY.tagline}</p>
            <p className="mt-4 text-sm text-slate-400 leading-relaxed max-w-sm">
              End-to-end ERP implementation, business process advisory, SAP &amp; Oracle
              training, and IT staffing services established in {COMPANY.established}.
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold text-white mb-4">Navigation</p>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-2 text-sm">
            <p className="text-xs font-semibold text-white mb-4">Reach Us</p>
            <p className="text-slate-400">Baner Road, Pune – 411045</p>
            <p className="text-slate-400 text-xs">{COMPANY.branches.join(' · ')}</p>
            <p className="pt-2">
              <a
                href={`mailto:${COMPANY.emails[1]}`}
                className="text-slate-300 hover:text-white transition-colors"
              >
                {COMPANY.emails[1]}
              </a>
            </p>
            <p>
              <a
                href={`tel:${COMPANY.phones[0].replace(/\s+/g, '')}`}
                className="font-mono tabular-nums text-slate-300 hover:text-white transition-colors"
              >
                {COMPANY.phones[0]}
              </a>
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</p>
          <p className="font-mono tabular-nums">
            GSTIN: {COMPANY.gstin} · {COMPANY.website}
          </p>
        </div>
      </div>
    </footer>
  );
}
