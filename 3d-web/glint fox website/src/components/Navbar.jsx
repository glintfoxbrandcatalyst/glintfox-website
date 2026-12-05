import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { CONTACT_INFO, NAV_LINKS } from '../data/agencyData';

export default function Navbar({ onOpenAudit, onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = (href) => {
    setDrawerOpen(false);
    onNavigate(href);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-white/10 bg-[#050507]/75 py-3.5 backdrop-blur-xl'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3.5 sm:gap-4 sm:px-8 lg:px-12">
          {/* Left: Official GLINTFOX Logo */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#hero');
            }}
            className="group inline-flex shrink-0 items-center focus:outline-none"
          >
            <img
              src="/glintfox-logo.png"
              alt="GLINTFOX"
              className="h-9 w-auto object-contain drop-shadow-[0_0_16px_rgba(255,164,27,0.22)] transition-transform duration-300 group-hover:scale-[1.03] sm:h-11"
            />
          </a>

          {/* Right: Let's Talk + Menu Drawer Trigger */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-4">
            <button
              type="button"
              onClick={() => onOpenAudit()}
              className="group inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-[#00B4FF]/35 bg-white/[0.06] px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.08em] text-white transition-all hover:border-[#FFA41B] hover:bg-gradient-to-r hover:from-[#FFA41B] hover:to-[#FF6B1A] hover:text-black sm:gap-2 sm:px-5 sm:py-2.5 sm:text-xs sm:tracking-[0.14em]"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-3 w-3 shrink-0 text-[#00B4FF] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-black sm:h-3.5 sm:w-3.5" />
            </button>

            <button
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen(true)}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-colors hover:border-[#00B4FF]/70 hover:text-[#00B4FF] sm:h-10 sm:w-10"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Slide-over Navigation Drawer */}
      <div
        aria-hidden={!drawerOpen}
        className={`fixed inset-0 z-[90] transition-opacity duration-300 ${
          drawerOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <div
          onClick={() => setDrawerOpen(false)}
          className="absolute inset-0 bg-black/75 backdrop-blur-md"
        />
        <aside
          className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col justify-between border-l border-white/10 bg-[#08090E]/95 p-7 backdrop-blur-2xl transition-transform duration-500 sm:p-10 ${
            drawerOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between">
            <img
              src="/glintfox-logo.png"
              alt="GLINTFOX"
              className="h-8 w-auto object-contain"
            />
            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setDrawerOpen(false)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-[#00B4FF] hover:text-[#00B4FF]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <nav className="my-auto flex flex-col gap-3 py-8">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.href);
                }}
                className="group flex items-baseline justify-between border-b border-white/[0.07] py-2.5 transition-colors hover:border-[#00B4FF]/45"
              >
                <span className="font-display text-2xl font-bold uppercase tracking-tight text-white transition-transform duration-300 group-hover:translate-x-2 group-hover:text-[#FFA41B] sm:text-3xl">
                  {item.label}
                </span>
                <span className="font-heading text-xs tracking-[0.2em] text-white/35 group-hover:text-[#00B4FF]">
                  {item.index}
                </span>
              </a>
            ))}
          </nav>

          <div className="space-y-4 border-t border-white/10 pt-6">
            <div className="space-y-1 text-xs text-white/60">
              <p className="font-medium uppercase tracking-[0.16em] text-[#FFA41B]">
                Karachi Studio
              </p>
              <p>{CONTACT_INFO.address}</p>
              <p className="pt-1 text-white/80">{CONTACT_INFO.phone}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setDrawerOpen(false);
                onOpenAudit();
              }}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FFA41B] via-[#FF6B1A] to-[#D9267A] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-[0_0_24px_rgba(255,107,26,0.3)] transition-transform hover:scale-[1.01]"
            >
              <span>Get Your Free Audit</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </aside>
      </div>
    </>
  );
}
