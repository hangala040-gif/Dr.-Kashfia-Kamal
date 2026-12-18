import React from 'react';
import { Users, Building2, MapPin, Star } from 'lucide-react';
import { ExpertiseIcon } from './MedicalIcons.jsx';

export default function ExpertiseSection({ data, onSelectExpertise }) {
  return (
    <section id="expertise" className="py-14 sm:py-20 lg:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Centered Header with Tapering Pink Rules */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="flex items-center justify-center gap-3 sm:gap-5">
            <span className="hidden sm:block h-[1.5px] w-24 bg-gradient-to-r from-transparent via-[#DF125E]/50 to-[#DF125E]" />
            <h2 className="font-serif-display text-[26px] sm:text-3xl lg:text-[36px] font-bold text-[#0F1E46] tracking-tight">
              {data.expertise.heading}
            </h2>
            <span className="hidden sm:block h-[1.5px] w-24 bg-gradient-to-l from-transparent via-[#DF125E]/50 to-[#DF125E]" />
          </div>
          <p className="mt-2.5 sm:mt-3 text-[15px] sm:text-lg text-[#0F1E46]/80">
            {data.expertise.subtitle}
          </p>
        </div>

        {/* 4 Equal Expertise Cards */}
        <div className="mt-8 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {data.expertise.items.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectExpertise(item)}
              className="group flex flex-row sm:flex-col items-center sm:justify-center text-left sm:text-center min-h-[112px] sm:min-h-[225px] rounded-2xl border border-slate-200/90 bg-white px-5 py-5 sm:px-6 sm:py-10 gap-4 sm:gap-0 shadow-[0_4px_20px_rgba(15,30,70,0.03)] transition-all duration-150 hover:border-[#DF125E]/50 hover:shadow-[0_10px_30px_rgba(223,18,94,0.08)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DF125E]"
            >
              <div className="flex h-14 w-14 sm:h-16 sm:w-16 shrink-0 items-center justify-center transition-transform duration-150 group-hover:scale-105">
                <ExpertiseIcon id={item.id} className="h-12 w-12 sm:h-14 sm:w-14" />
              </div>
              <div className="min-w-0 sm:mt-4">
                <h3 className="text-base sm:text-lg font-bold text-[#0F1E46] leading-snug">
                  {item.title}
                </h3>
                {item.desc && (
                  <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed sm:max-w-[230px]">
                    {item.desc}
                  </p>
                )}
              </div>
            </button>
          ))}
        </div>

        {/* Experience Stat Strip + Angled "Your Health Our Priority" Block */}
        <div
          id="experience"
          className="mt-8 sm:mt-10 overflow-hidden rounded-2xl border border-[#DF125E]/10 bg-[#FDF2F6] shadow-[0_6px_24px_rgba(15,30,70,0.04)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* 4 Metrics */}
            <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#DF125E]/15 py-3 sm:py-7 lg:py-8">
              {/* 8+ Years */}
              <div className="flex items-center gap-3.5 px-5 sm:px-6 py-3.5 sm:py-1">
                <Users className="h-8 w-8 sm:h-10 sm:w-10 shrink-0 text-[#DF125E]" />
                <div className="min-w-0">
                  <p className="text-base sm:text-lg font-bold text-[#0F1E46] tabular-nums leading-tight">
                    {data.experienceStrip.yearsTitle}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-700 leading-snug">
                    {data.experienceStrip.yearsSub}
                  </p>
                </div>
              </div>

              {/* CMCH */}
              <div className="flex items-center gap-3.5 px-5 sm:px-6 py-3.5 sm:py-1">
                <Building2 className="h-8 w-8 sm:h-10 sm:w-10 shrink-0 text-[#DF125E]" />
                <p className="text-xs sm:text-[13px] font-medium text-[#0F1E46] leading-snug">
                  {data.experienceStrip.hospital}
                </p>
              </div>

              {/* Chattogram */}
              <div className="flex items-center gap-3.5 px-5 sm:px-6 py-3.5 sm:py-1">
                <MapPin className="h-8 w-8 sm:h-9 sm:w-9 shrink-0 text-[#DF125E]" />
                <p className="text-[15px] sm:text-base font-semibold text-[#0F1E46]">
                  {data.experienceStrip.city}
                </p>
              </div>

              {/* 5.0 Rating */}
              <div className="flex items-center gap-3.5 px-5 sm:px-6 py-3.5 sm:py-1">
                <Star className="h-8 w-8 sm:h-9 sm:w-9 shrink-0 fill-[#DF125E] text-[#DF125E]" />
                <div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-base sm:text-lg font-bold text-[#0F1E46] tabular-nums">
                      {data.experienceStrip.rating}
                    </span>
                    <span className="text-xs text-slate-600 tabular-nums">
                      {data.experienceStrip.reviewsCount}
                    </span>
                  </div>
                  <div className="mt-1 flex items-center gap-0.5" aria-label="5 out of 5 stars">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className="h-3.5 w-3.5 sm:h-4 sm:w-4 fill-[#DF125E] text-[#DF125E]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Angled Crimson Block */}
            <div className="lg:col-span-3 relative flex flex-col items-center justify-center bg-[#DF125E] px-6 py-6 sm:py-7 text-center text-white">
              {/* Slanted left edge wedge on desktop */}
              <svg
                viewBox="0 0 36 120"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="hidden lg:block pointer-events-none absolute -left-8 top-0 h-full w-9"
              >
                <polygon points="36,0 36,120 0,120" fill="#DF125E" />
              </svg>
              <p className="font-serif-display text-xl sm:text-2xl lg:text-[26px] font-bold leading-tight">
                {data.experienceStrip.priorityLine1}
              </p>
              <p className="font-serif-display text-xl sm:text-2xl lg:text-[26px] font-bold leading-tight">
                {data.experienceStrip.priorityLine2}
              </p>
              <span
                aria-hidden="true"
                className="mt-2.5 h-[1.5px] w-14 rounded-full bg-white/55"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
