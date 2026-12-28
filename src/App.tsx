import React, { useEffect } from 'react';
import { ChevronRight } from 'lucide-react';
import BookingCTA, { BookingProvider } from './components/BookingCTA';
import { NAV_LINKS } from './constants/data';
import LogoImage from './오리 - 로고_브라운(화이트).png';

import HeroSection from './components/sections/HeroSection';
import SolutionPainSection from './components/sections/SolutionPainSection';
import SolutionDietSection from './components/sections/SolutionDietSection';
import SolutionInternalSection from './components/sections/SolutionInternalSection';
import SolutionAutoSection from './components/sections/SolutionAutoSection';
import InteriorSection from './components/sections/InteriorSection';
import ReviewSection from './components/sections/ReviewSection';
import FooterSection from './components/sections/FooterSection';

export default function App() {
  useEffect(() => {
    // A webfont swap can reflow the content above an incoming clinic link.
    // Re-align once after fonts settle, unless the visitor has taken over.
    let pending: AbortController | undefined;
    let frame = 0;
    const cancel = () => {
      pending?.abort();
      cancelAnimationFrame(frame);
    };
    const openSection = () => {
      cancel();
      const id = window.location.hash.slice(1);
      if (!id.startsWith('clinic-')) return;
      const section = document.getElementById(id);
      if (!section) return;

      const controller = new AbortController();
      pending = controller;
      const { signal } = controller;
      for (const event of ['pointerdown', 'wheel', 'touchstart', 'keydown']) {
        window.addEventListener(event, cancel, { signal, passive: true });
      }
      frame = requestAnimationFrame(async () => {
        section.scrollIntoView({ block: 'start' });
        await document.fonts.ready;
        if (signal.aborted) return;
        frame = requestAnimationFrame(() => {
          section.scrollIntoView({ block: 'start' });
          controller.abort();
        });
      });
    };
    openSection();
    window.addEventListener('hashchange', openSection);
    return () => {
      cancel();
      window.removeEventListener('hashchange', openSection);
    };
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      block: 'start',
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  };

  return (
    <BookingProvider>
    <div id="home" className="min-h-screen text-primary bg-[#faf8f3] selection:bg-accent/40">
      <header className="site-header">
        <div className="site-bar">
          <button type="button" className="site-brand" onClick={() => scrollTo('home')}>
            <img src={LogoImage} alt="" width="32" height="32" />
            오리한의원
          </button>
          <button type="button" className="site-info" onClick={() => scrollTo('info')}>
            위치·시간 <ChevronRight aria-hidden="true" />
          </button>
          <BookingCTA text="네이버 예약" showIcon={false} />
        </div>
        <nav className="clinic-nav" aria-label="진료 메뉴">
          {NAV_LINKS.map(({ id, label }) => (
            <button key={id} type="button" aria-controls={id} onClick={() => scrollTo(id)}>
              {label}
            </button>
          ))}
        </nav>
      </header>

      <main>
        <HeroSection onSelect={scrollTo} />
        <SolutionInternalSection />
        <SolutionPainSection />
        <div className="care-shell">
          <SolutionAutoSection />
          <SolutionDietSection />
        </div>
        <InteriorSection />
        <ReviewSection />
      </main>
      <FooterSection />
    </div>
    </BookingProvider>
  );
}
