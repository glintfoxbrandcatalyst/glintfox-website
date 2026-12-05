import { useState } from 'react';
import { ArrowUpRight, Check, Copy, MapPin, Phone } from 'lucide-react';
import { AUDIT_INTERESTS, CONTACT_INFO, NAV_LINKS } from '../data/agencyData';

export default function ContactFooterSection({ onOpenAudit, onNavigate }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${CONTACT_INFO.email}`;
    }
  };

  return (
    <footer
      id="contact"
      className="relative z-10 border-t border-white/10 bg-gradient-to-b from-transparent to-[#050507]/90 pt-24 pb-12 sm:pt-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Content Column (Right side framed by 3D Brand Megaphone) */}
          <div className="lg:col-span-8">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-[#FF6B1A]" />
              <span className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#FF6B1A]">
                07 // INITIATE LAUNCH
              </span>
            </div>

            <h2 className="font-display text-[clamp(2.6rem,5.5vw,4.65rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.01em] text-white">
              READY TO BECOME{' '}
              <span className="text-gradient-catalyst">IMPOSSIBLE TO IGNORE?</span>
            </h2>

            {/* Oversized Interactive Email CTA aligned cleanly with Copy pill */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="group inline-flex max-w-full items-center gap-2.5 break-all font-heading text-[clamp(1.05rem,2.3vw,1.7rem)] font-semibold tracking-tight text-white underline decoration-white/25 underline-offset-8 transition-colors hover:text-[#FFA41B] hover:decoration-[#FFA41B]"
              >
                <span>{CONTACT_INFO.email}</span>
                <ArrowUpRight className="hidden h-5 w-5 shrink-0 text-[#00B4FF] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:inline-block" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-white/80 transition-colors hover:border-[#FFA41B]/60 hover:text-[#FFA41B]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Free Audit Quick Triggers */}
            <div className="glass-panel mt-10 rounded-3xl p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                <div>
                  <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-[#F59E0B]">
                    Growth Diagnostic
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold uppercase text-white">
                    Get Your Free Audit
                  </h3>
                  <p className="mt-1.5 text-sm text-white/65">
                    Select your primary growth priority to launch a tailored brand &amp;
                    funnel audit.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenAudit()}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FFA41B] via-[#FF6B1A] to-[#D9267A] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-[0_0_28px_rgba(255,107,26,0.35)] transition-transform hover:scale-[1.02]"
                >
                  <span>Start Free Audit</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5 border-t border-white/10 pt-5">
                {AUDIT_INTERESTS.map((interest) => (
                  <button
                    key={interest}
                    type="button"
                    onClick={() => onOpenAudit(interest)}
                    className="rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 text-xs font-medium text-white/80 transition-all hover:border-[#F59E0B] hover:bg-[#F59E0B]/15 hover:text-white"
                  >
                    {interest}
                  </button>
                ))}
              </div>
            </div>

            {/* Direct Phone & Studio Address */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <a
                href={CONTACT_INFO.phoneHref}
                className="glass-panel group flex items-start gap-4 rounded-2xl p-5 transition-colors hover:border-[#3B82F6]/50"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#3B82F6]/15 text-[#3B82F6]">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <span className="block font-heading text-[11px] uppercase tracking-[0.18em] text-white/45">
                    Direct Line
                  </span>
                  <span className="mt-1 block font-heading text-base font-semibold text-white group-hover:text-[#3B82F6]">
                    {CONTACT_INFO.phone}
                  </span>
                </div>
              </a>

              <div className="glass-panel flex items-start gap-4 rounded-2xl p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F59E0B]/15 text-[#F59E0B]">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <span className="block font-heading text-[11px] uppercase tracking-[0.18em] text-white/45">
                    Karachi HQ
                  </span>
                  <span className="mt-1 block text-sm font-medium leading-snug text-white/90">
                    {CONTACT_INFO.address}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Negative Space for 3D Particle Astronaut */}
          <div className="hidden min-h-[420px] lg:col-span-4 lg:block" aria-hidden="true" />
        </div>

        {/* Bottom Legal & Quick Links Bar */}
        <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-8 text-xs text-white/45 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-3">
            <img
              src="/glintfox-logo.png"
              alt="GLINTFOX"
              className="h-7 w-auto object-contain"
            />
            <span>•</span>
            <span>© {new Date().getFullYear()} GLINTFOX Brand Catalyst. Karachi, Pakistan.</span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            {NAV_LINKS.slice(1, 6).map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(link.href);
                }}
                className="uppercase tracking-[0.14em] transition-colors hover:text-[#F59E0B]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
