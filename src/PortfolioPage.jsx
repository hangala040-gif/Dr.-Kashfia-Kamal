import React, { useState, useEffect, useCallback } from 'react';
import { DOCTOR_TRANSLATIONS } from './data/doctorProfile.js';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import AboutSection from './components/AboutSection.jsx';
import ExpertiseSection from './components/ExpertiseSection.jsx';
import ChambersSection from './components/ChambersSection.jsx';
import GallerySection from './components/GallerySection.jsx';
import TestimonialsSection from './components/TestimonialsSection.jsx';
import ClinicalFaqSection from './components/ClinicalFaqSection.jsx';
import ContactSection from './components/ContactSection.jsx';
import Footer from './components/Footer.jsx';
import AboutPage from './components/AboutPage.jsx';
import ChambersPage from './components/ChambersPage.jsx';
import TestimonialsPage from './components/TestimonialsPage.jsx';
import ExpertisePage from './components/ExpertisePage.jsx';

function parseHashRoute() {
  const hash = window.location.hash || '';
  if (hash === '#/about') return { page: 'about', expertiseId: '' };
  if (hash === '#/chambers') return { page: 'chambers', expertiseId: '' };
  if (hash === '#/testimonials') return { page: 'testimonials', expertiseId: '' };
  if (hash.startsWith('#/expertise/')) {
    return { page: 'expertise', expertiseId: hash.replace('#/expertise/', '') };
  }
  return { page: 'home', expertiseId: '' };
}

export default function PortfolioPage() {
  const [lang, setLang] = useState('en');
  const [activePage, setActivePage] = useState(() => parseHashRoute().page);
  const [selectedExpertiseId, setSelectedExpertiseId] = useState(
    () => parseHashRoute().expertiseId || 'brain'
  );
  const [activeSection, setActiveSection] = useState('about');
  const [preselectedSpecialty, setPreselectedSpecialty] = useState('');
  const [preselectedChamber, setPreselectedChamber] = useState('');
  const [pendingScrollId, setPendingScrollId] = useState('');

  const data = DOCTOR_TRANSLATIONS[lang];

  // Sync browser Back/Forward hash navigation
  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashRoute();
      setActivePage(parsed.page);
      if (parsed.expertiseId) setSelectedExpertiseId(parsed.expertiseId);
      if (parsed.page !== 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Scroll-spy for home page sections
  useEffect(() => {
    if (activePage !== 'home') return;
    const sectionIds = ['about', 'expertise', 'chambers', 'gallery', 'reviews', 'contact'];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 150;
      let current = 'about';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activePage]);

  // Execute deferred scroll after navigating back to home from a sub-page
  useEffect(() => {
    if (activePage !== 'home' || !pendingScrollId) return;
    const targetId = pendingScrollId;
    setPendingScrollId('');
    requestAnimationFrame(() => {
      if (targetId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }, [activePage, pendingScrollId]);

  const openPage = useCallback((page, expertiseId = '') => {
    if (page === 'expertise' && expertiseId) {
      setSelectedExpertiseId(expertiseId);
      window.location.hash = `#/expertise/${expertiseId}`;
    } else if (page === 'home') {
      if (window.location.hash.startsWith('#/')) {
        window.history.pushState(null, '', window.location.pathname + window.location.search);
      }
    } else {
      window.location.hash = `#/${page}`;
    }
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateToHomeSection = useCallback(
    (sectionId) => {
      if (activePage !== 'home') {
        if (window.location.hash.startsWith('#/')) {
          window.history.pushState(null, '', window.location.pathname + window.location.search);
        }
        setActivePage('home');
        setPendingScrollId(sectionId);
        return;
      }
      if (sectionId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [activePage]
  );

  const scrollToContact = useCallback(
    ({ specialty = '', chamber = '' } = {}) => {
      if (specialty) setPreselectedSpecialty(specialty);
      if (chamber) setPreselectedChamber(chamber);
      navigateToHomeSection('contact');
    },
    [navigateToHomeSection]
  );

  const currentNavHighlight =
    activePage === 'about'
      ? 'about'
      : activePage === 'chambers'
        ? 'chambers'
        : activePage === 'testimonials'
          ? 'reviews'
          : activePage === 'expertise'
            ? 'expertise'
            : activeSection;

  const activeExpertiseItem =
    data.expertise.items.find((item) => item.id === selectedExpertiseId) ||
    data.expertise.items[0];

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F1E46] overflow-x-hidden">
      <Navbar
        data={data}
        activeSection={currentNavHighlight}
        lang={lang}
        onToggleLang={setLang}
        onNavigateSection={navigateToHomeSection}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <>
            <Hero
              data={data}
              onOpenBooking={() => scrollToContact()}
              onOpenIntro={() => openPage('about')}
            />

            <AboutSection data={data} onOpenCV={() => openPage('about')} />

            <ExpertiseSection
              data={data}
              onSelectExpertise={(item) => openPage('expertise', item.id)}
            />

            <ChambersSection
              data={data}
              onBookChamber={(chamberName) => scrollToContact({ chamber: chamberName })}
              onOpenAllChambers={() => openPage('chambers')}
            />

            <GallerySection data={data} />

            <TestimonialsSection
              data={data}
              onOpenAllTestimonials={() => openPage('testimonials')}
            />

            <ClinicalFaqSection data={data} />

            <ContactSection
              data={data}
              preselectedSpecialty={preselectedSpecialty}
              preselectedChamber={preselectedChamber}
            />
          </>
        )}

        {activePage === 'about' && (
          <AboutPage
            data={data}
            onBackHome={() => navigateToHomeSection('home')}
            onOpenBooking={() => scrollToContact()}
            onSelectExpertise={(item) => openPage('expertise', item.id)}
            onOpenChambers={() => openPage('chambers')}
          />
        )}

        {activePage === 'chambers' && (
          <ChambersPage
            data={data}
            onBackHome={() => navigateToHomeSection('chambers')}
            onBookChamber={(chamberName) => scrollToContact({ chamber: chamberName })}
          />
        )}

        {activePage === 'testimonials' && (
          <TestimonialsPage
            data={data}
            onBackHome={() => navigateToHomeSection('reviews')}
            onOpenBooking={() => scrollToContact()}
          />
        )}

        {activePage === 'expertise' && (
          <ExpertisePage
            data={data}
            activeItem={activeExpertiseItem}
            onSelectExpertise={(item) => openPage('expertise', item.id)}
            onBackHome={() => navigateToHomeSection('expertise')}
            onBookSpecialty={(title) => scrollToContact({ specialty: title })}
          />
        )}
      </main>

      <Footer
        data={data}
        onOpenBooking={() => scrollToContact()}
        onOpenCV={() => openPage('about')}
        onNavigateSection={navigateToHomeSection}
      />
    </div>
  );
}
