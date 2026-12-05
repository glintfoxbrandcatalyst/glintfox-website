import { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { AUDIT_INTERESTS, CONTACT_INFO } from '../data/agencyData';

export default function AuditModal({ isOpen, initialInterest, onClose }) {
  const [interest, setInterest] = useState(initialInterest || AUDIT_INTERESTS[0]);
  const [form, setForm] = useState({
    name: '',
    email: '',
    brand: '',
    phone: '',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialInterest) setInterest(initialInterest);
  }, [initialInterest]);

  useEffect(() => {
    if (!isOpen) return;
    setSubmitted(false);
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const mailtoSubject = encodeURIComponent(
    `[GLINTFOX Free Audit] ${interest} — ${form.brand || form.name || 'New Inquiry'}`
  );
  const mailtoBody = encodeURIComponent(
    `Primary Interest: ${interest}\nName: ${form.name}\nEmail: ${form.email}\nBrand/Website: ${form.brand}\nPhone: ${form.phone}\n\nNotes:\n${form.notes}`
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="audit-modal-title"
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-lg"
      />

      <div className="relative z-10 max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/15 bg-[#090A10]/95 p-6 shadow-[0_32px_120px_rgba(0,0,0,0.85)] backdrop-blur-2xl sm:p-9">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 font-heading text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FFA41B]">
              <img src="/glintfox-mark.png" alt="" className="h-4 w-auto object-contain" />
              GLINTFOX Brand Catalyst
            </span>
            <h2
              id="audit-modal-title"
              className="mt-2 font-display text-2xl font-extrabold uppercase tracking-tight text-white sm:text-3xl"
            >
              Get Your Free Audit
            </h2>
          </div>

          <button
            type="button"
            aria-label="Close audit modal"
            onClick={onClose}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {submitted ? (
          <div className="mt-8 rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.06] p-6 text-center sm:p-8">
            <CheckCircle2 className="mx-auto h-11 w-11 text-emerald-400" />
            <h3 className="mt-4 font-display text-2xl font-bold uppercase text-white">
              Audit Brief Queued
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-white/75">
              Thank you, <span className="font-semibold text-white">{form.name}</span>. Our
              Karachi strategy &amp; motion directors have logged your{' '}
              <span className="text-[#F59E0B]">{interest}</span> audit request.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`mailto:${CONTACT_INFO.email}?subject=${mailtoSubject}&body=${mailtoBody}`}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F59E0B] to-[#FF5A1F] px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-black"
              >
                <span>Send via Email Client</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-white/20 px-6 py-3 text-xs font-medium uppercase tracking-[0.15em] text-white/80 hover:border-white"
              >
                Return to Site
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-7 space-y-6">
            {/* Primary Interest Pills */}
            <div>
              <label className="mb-3 block font-heading text-xs font-semibold uppercase tracking-[0.18em] text-white/75">
                Primary Interest
              </label>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {AUDIT_INTERESTS.map((option) => {
                  const selected = interest === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setInterest(option)}
                      className={`rounded-xl border px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.12em] transition-all ${
                        selected
                          ? 'border-[#F59E0B] bg-[#F59E0B]/15 text-white shadow-[0_0_20px_rgba(245,158,11,0.18)]'
                          : 'border-white/12 bg-white/[0.03] text-white/65 hover:border-white/30 hover:text-white'
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-white/70">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Ahsan Raza"
                  className="w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-[#F59E0B]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-white/70">
                  Work Email *
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="founder@brand.com"
                  className="w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-[#F59E0B]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-white/70">
                  Brand / Website
                </label>
                <input
                  type="text"
                  value={form.brand}
                  onChange={(e) => setForm({ ...form, brand: e.target.value })}
                  placeholder="https://yourbrand.com"
                  className="w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-[#3B82F6]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-white/70">
                  Phone / WhatsApp
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+92 300 0000000"
                  className="w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-[#3B82F6]"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-white/70">
                What are we scaling or launching?
              </label>
              <textarea
                rows={3}
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder="Tell us about your upcoming launch, CGI motion goals, or growth targets..."
                className="w-full resize-none rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-[#FF5A1F]"
              />
            </div>

            <div className="flex flex-col-reverse items-center justify-between gap-4 border-t border-white/10 pt-5 sm:flex-row">
              <span className="text-xs text-white/45">
                Or call directly:{' '}
                <a href={CONTACT_INFO.phoneHref} className="text-white/80 hover:text-[#F59E0B]">
                  {CONTACT_INFO.phone}
                </a>
              </span>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FFA41B] via-[#FF6B1A] to-[#D9267A] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-[0_0_28px_rgba(255,107,26,0.35)] transition-transform hover:scale-[1.02] sm:w-auto"
              >
                <span>Request Free Audit</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
