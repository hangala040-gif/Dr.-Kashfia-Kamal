import React from 'react';
import { MapPin, Clock, Building2, ArrowRight, Plus } from 'lucide-react';

export default function ChambersSection({ data, onBookChamber, onOpenAllChambers }) {
  const featuredChambers = data.chambers.items.slice(0, 2);

  return (
    <section id="chambers" className="py-14 sm:py-20 lg:py-28 bg-[#FAFBFD] border-t border-slate-200/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Centered Header with Tapering Pink Rules */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="flex items-center justify-center gap-3 sm:gap-5">
            <span className="hidden sm:block h-[1.5px] w-24 bg-gradient-to-r from-transparent via-[#DF125E]/50 to-[#DF125E]" />
            <h2 className="font-serif-display text-[26px] sm:text-3xl lg:text-[36px] font-bold text-[#0F1E46] tracking-tight">
              {data.chambers.heading}
            </h2>
            <span className="hidden sm:block h-[1.5px] w-24 bg-gradient-to-l from-transparent via-[#DF125E]/50 to-[#DF125E]" />
          </div>
          <p className="mt-2.5 sm:mt-3 text-[15px] sm:text-lg text-[#0F1E46]/80">
            {data.chambers.subtitle}
          </p>
        </div>

        {/* Home Page: Show 2 Primary Chambers */}
        <div className="mt-8 sm:mt-12 grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-8">
          {featuredChambers.map((chamber) => (
            <article
              key={chamber.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-8 lg:p-9 shadow-[0_6px_24px_rgba(15,30,70,0.03)] transition-colors duration-150 hover:border-[#DF125E]/35"
            >
              <div>
                <p className="text-xs font-semibold text-[#DF125E]">{chamber.type}</p>
                <h3 className="mt-1.5 font-serif-display text-xl sm:text-2xl font-bold text-[#0F1E46] leading-snug">
                  {chamber.name}
                </h3>

                <div className="mt-4 sm:mt-5 space-y-3 border-y border-slate-200/80 py-4 sm:py-5 text-[13px] sm:text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-4 w-4 text-[#DF125E] shrink-0 mt-1" />
                    <span className="text-slate-700">{chamber.address}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Building2 className="h-4 w-4 text-[#DF125E] shrink-0 mt-1" />
                    <span className="text-slate-700">{chamber.room}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="h-4 w-4 text-[#DF125E] shrink-0 mt-1" />
                    <span className="font-semibold text-[#0F1E46] tabular-nums">
                      {chamber.days} · {chamber.hours}
                    </span>
                  </div>
                </div>

                <p className="mt-3.5 sm:mt-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {chamber.notes}
                </p>
              </div>

              <div className="mt-5 sm:mt-6 pt-1 sm:pt-2">
                <button
                  type="button"
                  onClick={() => onBookChamber(chamber.name)}
                  className="inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#0F1E46] px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#DF125E] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DF125E]"
                >
                  <span>{data.chambers.bookHereBtn}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* See More Chambers Button */}
        <div className="mt-8 sm:mt-10 flex justify-center">
          <button
            type="button"
            onClick={onOpenAllChambers}
            className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2.5 rounded-full border border-[#DF125E]/60 bg-white px-7 py-3 text-sm font-semibold text-[#0F1E46] shadow-xs transition-all duration-150 hover:bg-[#DF125E] hover:text-white hover:border-[#DF125E] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DF125E]"
          >
            <Plus className="h-4 w-4 shrink-0" />
            <span>
              {data.chambers.seeMoreBtn} ({data.chambers.items.length})
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
