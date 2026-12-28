import React, { useState, useEffect } from 'react';
import { MapPin } from 'lucide-react';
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
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
    <div className="min-h-screen text-primary bg-[#fefaf4] selection:bg-accent/40">
      
      {/* Sticky Header */}
      <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md' : 'bg-white/95 backdrop-blur-sm shadow-sm'}`}>
        <div className="site-bar">
          <div className="max-w-5xl px-4 md:px-6 mx-auto flex justify-between items-center">
            <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-2 md:gap-3 hover:opacity-80 transition-opacity focus-visible:outline-primary">
              <img src={LogoImage} alt="오리한의원 로고" className="w-10 h-10 md:w-12 md:h-12 object-contain bg-white rounded-full shadow-sm" onError={(e) => { e.currentTarget.style.display='none'; }}/>
              <span className="text-xl md:text-2xl font-bold tracking-tight text-primary">오리한의원</span>
            </button>
            <div className="flex items-center gap-3 md:gap-4">
              <button onClick={() => scrollTo('info')} className="text-primary font-bold text-sm md:text-base whitespace-nowrap transition-colors hover:text-[#166254] flex items-center gap-1">
                <MapPin className="w-4 h-4 md:w-5 md:h-5" /> 위치·시간
              </button>
              <BookingCTA className="px-4 py-2 md:px-6 md:py-3 text-base md:text-lg" text="빠른 예약" showIcon={false}/>
            </div>
          </div>
        </div>
        
        {/* Five clinic destinations stay visible in one row. */}
        <div className="w-full bg-white/50 border-t border-accent/10">
          <nav className="clinic-nav" aria-label="진료 메뉴">
            {NAV_LINKS.map(({ id, label }) => (
              <button key={id} type="button" onClick={() => scrollTo(id)}>
                {label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main>
        <HeroSection onSelect={scrollTo} />
        <SolutionInternalSection />
        <SolutionPainSection />
        <div className="other-care care-shell">
          <SolutionAutoSection />
          <SolutionDietSection />
        </div>
        <InteriorSection />
        <ReviewSection />
      </main>
      <FooterSection />
      
      {/* Floating Bottom Right Button */}
      <BookingCTA
        text="치료 예약"
        className="desktop-booking fixed bottom-6 right-6 md:bottom-8 md:right-8 z-50 px-5 py-3 rounded-full shadow-2xl border-2 border-primary/10 text-base md:text-lg"
      />
    </div>
    </BookingProvider>
  );
}
