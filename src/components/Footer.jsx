import React from 'react';
import { MapPin, ArrowRight, Heart } from 'lucide-react';

export default function Footer({
  data,
  onOpenBooking,
  onOpenCV,
  onNavigateSection,
}) {
  const scrollToSection = (id) => {
    if (onNavigateSection) {
      onNavigateSection(id);
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-[#F4F5FA] border-t border-slate-200/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-10 sm:py-12 lg:py-14">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 sm:gap-7">
          {/* Find Us */}
          <div className="flex items-start gap-3.5 md:border-r md:border-slate-300/80 md:pr-10">
            <MapPin className="h-6 w-6 shrink-0 text-[#DF125E] mt-0.5" />
            <div className="text-sm leading-snug">
              <p className="font-bold text-[#0F1E46]">{data.footer.findUs}</p>
              <p className="mt-0.5 text-slate-700">{data.footer.hospital}</p>
              <p className="text-slate-600">{data.footer.city}</p>
            </div>
          </div>

          {/* Dark Navy Social Circular Icons */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onOpenCV}
              aria-label="Facebook profile and academic overview"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0F1E46] text-white transition-transform duration-150 hover:scale-105 hover:bg-[#DF125E] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DF125E]"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
              </svg>
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('expertise')}
              aria-label="YouTube clinical briefings and expertise"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0F1E46] text-white transition-transform duration-150 hover:scale-105 hover:bg-[#DF125E] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DF125E]"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.94C17.93 4.8 12 4.8 12 4.8s-5.93 0-7.64.45a2.75 2.75 0 0 0-1.94 1.94C2 8.9 2 12 2 12s0 3.1.42 4.81a2.75 2.75 0 0 0 1.94 1.94c1.71.45 7.64.45 7.64.45s5.93 0 7.64-.45a2.75 2.75 0 0 0 1.94-1.94C22 15.1 22 12 22 12s0-3.1-.42-4.81zM10 15.1V8.9l5.3 3.1-5.3 3.1z" />
              </svg>
            </button>

            <button
              type="button"
              onClick={onOpenCV}
              aria-label="LinkedIn and medical credentials"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0F1E46] text-white transition-transform duration-150 hover:scale-105 hover:bg-[#DF125E] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DF125E]"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
              </svg>
            </button>
          </div>

          {/* Contact Us Pill Button */}
          <div className="w-full sm:w-auto">
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#DF125E] px-7 py-3 text-sm font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-[#C40E51] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DF125E] focus-visible:ring-offset-2"
            >
              <span>{data.footer.contactUs}</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Crimson Bar */}
      <div className="bg-[#DF125E] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-4 sm:py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left text-xs sm:text-sm">
          <p>{data.footer.copyright}</p>
          <p className="inline-flex items-center gap-1.5 font-medium">
            <span>{data.footer.dedication}</span>
            <Heart className="h-3.5 w-3.5 fill-current text-[#FFA79A]" aria-hidden="true" />
          </p>
        </div>
      </div>
    </footer>
  );
}
