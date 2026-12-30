import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY, INQUIRY_TOPICS } from '../data/starItData';

interface ContactSectionProps {
  selectedTopic: string;
}

interface FormState {
  name: string;
  email: string;
  phone: string;
  company: string;
  topic: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export function ContactSection({ selectedTopic }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    company: '',
    topic: selectedTopic || INQUIRY_TOPICS[0],
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedTopic) {
      setForm((prev) => ({ ...prev, topic: selectedTopic }));
      setSubmitted(false);
    }
  }, [selectedTopic]);

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (!form.name.trim()) {
      next.name = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 8) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please share a brief note about your requirement (10+ characters).';
    }
    return next;
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
    }
  }

  const mailtoHref = `mailto:${COMPANY.emails[1]}?subject=${encodeURIComponent(
    `${form.topic} Inquiry — ${form.name || 'Website Visitor'}`,
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nCompany / City: ${form.company}\nPhone: ${form.phone}\nEmail: ${form.email}\n\nRequirement:\n${form.message}`,
  )}`;

  return (
    <section id="contact" className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Validated inquiry form */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold text-[#1D4ED8] tracking-wide mb-3">
              Start a Conversation
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-tight">
              Schedule a discovery call or request a proposal.
            </h2>
            <p className="mt-4 text-[15px] text-slate-600 leading-relaxed max-w-xl">
              Share your current ERP goals, BRD advisory timeline, batch training inquiry, or
              staffing requirement. Our Pune consulting desk responds within one business day.
            </p>

            {submitted ? (
              <div className="mt-8 p-7 bg-[#F8FAFC] border border-slate-200 rounded-lg">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-6 h-6 text-[#1D4ED8] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-900">
                      Inquiry prepared for {form.name}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      Thank you for reaching out regarding{' '}
                      <span className="font-semibold text-slate-900">{form.topic}</span>. To send
                      this directly to our team at{' '}
                      <span className="font-mono text-slate-900">{COMPANY.emails[1]}</span>, open
                      your mail client below, or call us directly at{' '}
                      <span className="font-mono text-slate-900">{COMPANY.phones[0]}</span>.
                    </p>
                    <div className="mt-6 flex flex-wrap items-center gap-4">
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-md transition-colors whitespace-nowrap"
                      >
                        <Mail className="w-4 h-4" aria-hidden="true" />
                        Send via Email App
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setForm({
                            name: '',
                            email: '',
                            phone: '',
                            company: '',
                            topic: INQUIRY_TOPICS[0],
                            message: '',
                          });
                        }}
                        className="text-sm font-medium text-slate-700 hover:text-slate-950 border-b border-slate-300 pb-0.5 cursor-pointer"
                      >
                        Submit another inquiry
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your full name"
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-red-700 font-medium">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Work or Personal Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@company.com"
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-red-700 font-medium">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-red-700 font-medium">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Company / City
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      placeholder="Organization name, City"
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Service Interest
                  </label>
                  <select
                    id="contact-topic"
                    value={form.topic}
                    onChange={(e) => setForm({ ...form, topic: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15"
                  >
                    {INQUIRY_TOPICS.map((topic) => (
                      <option key={topic} value={topic}>
                        {topic}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Requirement Overview *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Briefly describe your business size, current software, training goal, or hiring timeline..."
                    className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15 resize-y"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-red-700 font-medium">{errors.message}</p>
                  )}
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="px-6 py-3 text-sm font-semibold text-white bg-[#0F172A] hover:bg-[#1D4ED8] rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                  >
                    Submit Consultation Request
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right: Head office & branch directory */}
          <aside className="lg:col-span-5 space-y-8 bg-[#F8FAFC] border border-slate-200 rounded-lg p-7 sm:p-8">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#1D4ED8] mb-3">
                <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Head Office · Pune</span>
              </div>
              <p className="font-display text-base font-bold text-slate-900">
                {COMPANY.name}
              </p>
              <address className="not-italic mt-2 text-sm text-slate-600 leading-relaxed">
                {COMPANY.headOffice.building}
                <br />
                {COMPANY.headOffice.street}
                <br />
                {COMPANY.headOffice.area}
              </address>
            </div>

            <div className="pt-6 border-t border-slate-200">
              <p className="text-xs font-semibold text-slate-900 mb-2">Branch Offices</p>
              <p className="text-sm text-slate-600">{COMPANY.branches.join(' · ')}</p>
            </div>

            <div className="pt-6 border-t border-slate-200 space-y-3">
              <p className="text-xs font-semibold text-slate-900">Direct Contact</p>
              <div className="space-y-2">
                {COMPANY.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone.replace(/\s+/g, '')}`}
                    className="flex items-center gap-2.5 text-sm font-mono tabular-nums text-slate-700 hover:text-[#1D4ED8] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                    <span>{phone}</span>
                  </a>
                ))}
                {COMPANY.emails.map((email) => (
                  <a
                    key={email}
                    href={`mailto:${email}`}
                    className="flex items-center gap-2.5 text-sm text-slate-700 hover:text-[#1D4ED8] transition-colors"
                  >
                    <Mail className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                    <span>{email}</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-slate-200 text-xs text-slate-500 space-y-1">
              <p>
                Website:{' '}
                <span className="font-mono text-slate-700">{COMPANY.website}</span>
              </p>
              <p>
                GSTIN: <span className="font-mono tabular-nums text-slate-700">{COMPANY.gstin}</span>
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
