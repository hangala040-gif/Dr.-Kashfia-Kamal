import React, { useState } from 'react';
import { MessageSquareQuote, ArrowRight } from 'lucide-react';

export default function TestimonialsSection({ data, onOpenAllTestimonials }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const items = data.testimonials.items;
  const current = items[activeIndex] || items[0];

  return (
    <section id="reviews" className="py-14 sm:py-20 lg:py-24 bg-[#FAFBFD] border-t border-slate-200/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Centered Header with Tapering Pink Rules */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="flex items-center justify-center gap-3 sm:gap-5">
            <span className="hidden sm:block h-[1.5px] w-24 bg-gradient-to-r from-transparent via-[#DF125E]/50 to-[#DF125E]" />
            <h2 className="font-serif-display text-[26px] sm:text-3xl lg:text-[36px] font-bold text-[#0F1E46] tracking-tight">
              {data.testimonials.heading}
            </h2>
            <span className="hidden sm:block h-[1.5px] w-24 bg-gradient-to-l from-transparent via-[#DF125E]/50 to-[#DF125E]" />
          </div>
        </div>

        {/* Soft Blush Testimonial Box */}
        <div className="mt-8 sm:mt-10 rounded-2xl border border-[#DF125E]/10 bg-[#FDF5F8] px-5 py-7 sm:px-12 sm:py-12 lg:px-14 lg:py-14 shadow-[0_6px_24px_rgba(15,30,70,0.03)]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 sm:gap-8">
            <div className="flex flex-col sm:flex-row items-start gap-2 sm:gap-7">
              <span
                aria-hidden="true"
                className="font-serif-display text-5xl sm:text-7xl lg:text-8xl leading-none text-[#DF125E] select-none shrink-0 sm:-mt-3"
              >
                “
              </span>

              <div>
                <blockquote className="font-serif-display italic text-[19px] sm:text-2xl lg:text-[28px] text-[#0F1E46] leading-relaxed">
                  {current.quote}
                </blockquote>
                <p className="mt-4 text-xs sm:text-base font-semibold text-[#0F1E46]/85">
                  — {current.author}{' '}
                  <span className="block sm:inline text-[#DF125E] font-medium mt-0.5 sm:mt-0">
                    <span className="hidden sm:inline">· </span>
                    {current.procedure}
                  </span>
                </p>
              </div>
            </div>

            {/* Pagination Dots */}
            <div
              className="flex items-center gap-2.5 self-center sm:self-end shrink-0"
              role="tablist"
              aria-label="Patient testimonials"
            >
              {items.map((_, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={idx}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`View testimonial ${idx + 1}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-3.5 w-3.5 sm:h-3 sm:w-3 rounded-full transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DF125E] ${
                      active ? 'bg-[#DF125E]' : 'bg-[#DF125E]/20 hover:bg-[#DF125E]/45'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* See All Testimonials Button */}
        <div className="mt-7 sm:mt-9 flex justify-center">
          <button
            type="button"
            onClick={onOpenAllTestimonials}
            className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2.5 rounded-full border border-[#DF125E]/60 bg-white px-7 py-3 text-sm font-semibold text-[#0F1E46] shadow-xs transition-all duration-150 hover:bg-[#DF125E] hover:text-white hover:border-[#DF125E] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DF125E]"
          >
            <MessageSquareQuote className="h-4 w-4 shrink-0" />
            <span>
              {data.testimonials.seeAllBtn} ({items.length})
            </span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </button>
        </div>
      </div>
    </section>
  );
}
