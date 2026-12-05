import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ParticleCanvas from './components/ParticleCanvas';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import MissionSection from './components/MissionSection';
import AgencySection from './components/AgencySection';
import CasesSection from './components/CasesSection';
import ExpertiseSection from './components/ExpertiseSection';
import ClientsSection from './components/ClientsSection';
import ContactFooterSection from './components/ContactFooterSection';
import AuditModal from './components/AuditModal';
import { AUDIT_INTERESTS } from './data/agencyData';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const lenisRef = useRef(null);
  const [auditOpen, setAuditOpen] = useState(false);
  const [auditInterest, setAuditInterest] = useState(AUDIT_INTERESTS[0]);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleOpenAudit = useCallback((interest) => {
    if (interest) setAuditInterest(interest);
    setAuditOpen(true);
  }, []);

  const handleNavigate = useCallback((href) => {
    const target = document.querySelector(href);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -24 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#050507] text-white">
      <CustomCursor />
      <ParticleCanvas />
      <div
        aria-hidden="true"
        className="bg-logo-aura pointer-events-none fixed inset-0 z-[1]"
      />
      <Navbar onOpenAudit={handleOpenAudit} onNavigate={handleNavigate} />

      <main className="relative z-10">
        <HeroSection onOpenAudit={handleOpenAudit} onNavigate={handleNavigate} />
        <MissionSection />
        <AgencySection />
        <CasesSection onOpenAudit={handleOpenAudit} />
        <ExpertiseSection onOpenAudit={handleOpenAudit} />
        <ClientsSection />
        <ContactFooterSection onOpenAudit={handleOpenAudit} onNavigate={handleNavigate} />
      </main>

      <AuditModal
        isOpen={auditOpen}
        initialInterest={auditInterest}
        onClose={() => setAuditOpen(false)}
      />
    </div>
  );
}
