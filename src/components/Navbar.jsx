import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrainLogoMark } from './MedicalIcons.jsx';

export default function Navbar({
  data,
  activeSection,
  lang,
  onToggleLang,
  onNavigateSection,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    if (onNavigateSection) {
      onNavigateSection(id);
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/75 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 sm:h-20 max-w-7xl items-center justify-between gap-2 sm:gap-6 lg:gap-8 px-3.5 sm:px-6 lg:px-10">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="flex items-center gap-2 sm:gap-2.5 text-[#0F1E46] min-w-0 shrink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DF125E] rounded-md"
        >
          <BrainLogoMark className="h-8 w-8 sm:h-9 sm:w-9 shrink-0" />
          <span className="font-serif-display text-[17px] sm:text-xl font-bold tracking-tight truncate">
            {data.brandName}
          </span>
        </a>

        {/* Zone 2: Single-line navigation links */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
          {data.nav.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`relative py-1.5 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DF125E] rounded-sm ${
                  isActive ? 'text-[#DF125E]' : 'text-[#0F1E46]/85 hover:text-[#DF125E]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#DF125E] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Compact Single-Button Toggle on Mobile + 2-Option Switch on Desktop */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Mobile (<640px): Single compact button showing target language (half width) */}
          <button
            type="button"
            onClick={() => onToggleLang(lang === 'en' ? 'bn' : 'en')}
            aria-label={lang === 'en' ? 'Switch language to বাংলা' : 'Switch language to English'}
            className="inline-flex sm:hidden min-h-[36px] items-center justify-center rounded-full border border-[#DF125E]/35 bg-[#FDF2F6] px-3.5 py-1.5 text-xs font-semibold text-[#DF125E] transition-colors duration-150 hover:bg-[#DF125E] hover:text-white active:scale-[0.97] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DF125E]"
          >
            {lang === 'en' ? 'বাংলা' : 'English'}
          </button>

          {/* Tablet/Desktop (>=640px): Two-button English | বাংলা switch */}
          <div
            className="hidden sm:inline-flex items-center gap-1 rounded-full border border-[#DF125E]/25 bg-[#FDF2F6] p-1"
            role="group"
            aria-label="Language translator"
          >
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              aria-pressed={lang === 'en'}
              className={`min-h-[32px] rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DF125E] ${
                lang === 'en'
                  ? 'bg-[#DF125E] text-white shadow-xs'
                  : 'text-[#0F1E46] hover:text-[#DF125E]'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('bn')}
              aria-pressed={lang === 'bn'}
              className={`min-h-[32px] rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DF125E] ${
                lang === 'bn'
                  ? 'bg-[#DF125E] text-white shadow-xs'
                  : 'text-[#0F1E46] hover:text-[#DF125E]'
              }`}
            >
              বাংলা
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex lg:hidden h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#0F1E46] hover:bg-slate-50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DF125E]"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200/80 bg-white px-4 py-3 shadow-lg">
          <nav className="flex flex-col divide-y divide-slate-100" aria-label="Mobile Navigation">
            {data.nav.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`flex min-h-[48px] items-center justify-between px-2 text-[15px] font-medium transition-colors ${
                    isActive
                      ? 'text-[#DF125E] font-semibold'
                      : 'text-[#0F1E46] hover:text-[#DF125E]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="h-2 w-2 rounded-full bg-[#DF125E]" />}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
