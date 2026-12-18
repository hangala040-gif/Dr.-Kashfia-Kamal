import React from 'react';
import { GraduationCap, Contact2, BriefcaseMedical, MapPin, ArrowRight } from 'lucide-react';
import RealisticBrainCanvas from './RealisticBrainCanvas.jsx';

export default function AboutSection({ data, onOpenCV }) {
  const iconMap = {
    education: GraduationCap,
    bmdc: Contact2,
    position: BriefcaseMedical,
    consultation: MapPin,
  };

  return (
    <section id="about" className="py-14 sm:py-20 lg:py-28 bg-white border-t border-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
          {/* Left: Realistic 3D Anatomical Brain & Neural Impulse Animation */}
          <div className="lg:col-span-4">
            <RealisticBrainCanvas />
          </div>

          {/* Center: Bio + Read More About Button */}
          <div className="lg:col-span-4">
            <span className="block h-[2.5px] w-20 bg-gradient-to-r from-[#DF125E] to-[#F7B2CC] rounded-full mb-4" />
            <h2 className="font-serif-display text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#0F1E46] leading-tight">
              {data.about.heading}
            </h2>
            <p className="mt-3.5 sm:mt-4 text-[15px] sm:text-[17px] text-slate-700 leading-relaxed">
              {data.about.bio}
            </p>
            <div className="mt-6 sm:mt-7">
              <button
                type="button"
                onClick={onOpenCV}
                className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2.5 rounded-full border border-[#DF125E]/60 bg-white px-6 py-2.5 text-sm font-semibold text-[#0F1E46] transition-all duration-150 hover:bg-[#DF125E] hover:text-white hover:border-[#DF125E] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DF125E]"
              >
                <span>{data.about.cta}</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>
            </div>
          </div>

          {/* Right: 4 Credential Rows with Pink Circular Icon Badges */}
          <div className="lg:col-span-4 lg:border-l lg:border-[#DF125E]/15 lg:pl-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 sm:gap-5 pt-4 sm:pt-2 lg:pt-0 border-t lg:border-t-0 border-slate-100">
            {data.about.credentials.map((cred) => {
              const Icon = iconMap[cred.id] || GraduationCap;
              return (
                <div key={cred.id} className="flex items-start gap-3.5 sm:gap-4">
                  <div className="mt-0.5 flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full bg-[#FCEBF2] text-[#DF125E]">
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>
                  <div className="text-sm leading-snug text-[#0F1E46]">
                    <p className="font-semibold tabular-nums">{cred.line1}</p>
                    {cred.line2 && <p className="text-slate-700 mt-0.5">{cred.line2}</p>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
