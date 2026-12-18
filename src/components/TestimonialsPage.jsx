import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Star, Calendar, ChevronRight } from 'lucide-react';

export default function TestimonialsPage({ data, onBackHome, onOpenBooking }) {
  const [selectedCat, setSelectedCat] = useState('all');

  const categories = Array.from(new Set(data.testimonials.items.map((item) => item.category)));
  const filtered =
    selectedCat === 'all'
      ? data.testimonials.items
      : data.testimonials.items.filter((item) => item.category === selectedCat);

  return (
    <div className="bg-white min-h-[75vh]">
      {/* Top Breadcrumb & Back Bar */}
      <div className="border-b border-slate-200/80 bg-[#FAFBFD]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-4 flex flex-wrap items-center justify-between gap-4">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs sm:text-sm text-slate-600">
            <button
              type="button"
              onClick={onBackHome}
              className="font-medium text-[#0F1E46] hover:text-[#DF125E] transition-colors cursor-pointer"
            >
              {data.pages.homeLabel}
            </button>
            <ChevronRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
            <span className="font-semibold text-[#DF125E]">
              {data.pages.testimonialsBreadcrumb}
            </span>
          </nav>

          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-1.5 text-xs sm:text-sm font-semibold text-[#0F1E46] hover:border-[#DF125E] hover:text-[#DF125E] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" />
            <span>{data.pages.backToHome}</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-10 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          {/* Header + Rating Summary */}
          <div className="text-center max-w-3xl mx-auto">
            <div className="flex items-center justify-center gap-3 sm:gap-5">
              <span className="hidden sm:block h-[1.5px] w-24 bg-gradient-to-r from-transparent via-[#DF125E]/50 to-[#DF125E]" />
              <h1 className="font-serif-display text-[26px] sm:text-4xl lg:text-[42px] font-bold text-[#0F1E46] tracking-tight">
                {data.testimonials.allModalTitle}
              </h1>
              <span className="hidden sm:block h-[1.5px] w-24 bg-gradient-to-l from-transparent via-[#DF125E]/50 to-[#DF125E]" />
            </div>
            <p className="mt-2.5 sm:mt-3 text-[15px] sm:text-lg text-[#0F1E46]/80">
              {data.testimonials.allModalSub}
            </p>

            {/* Rating Summary Strip */}
            <div className="mt-6 sm:mt-7 inline-flex flex-wrap items-center justify-center gap-3 sm:gap-4 rounded-2xl border border-[#DF125E]/15 bg-[#FDF5F8] px-5 sm:px-6 py-3">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="h-4 w-4 fill-[#DF125E] text-[#DF125E]" aria-hidden="true" />
                ))}
              </div>
              <span className="text-sm font-bold text-[#0F1E46] tabular-nums">
                {data.experienceStrip.rating} {data.experienceStrip.reviewsCount}
              </span>
              <span className="hidden sm:inline text-slate-300">|</span>
              <span className="text-xs sm:text-sm text-slate-600">
                {data.pages.verifiedStoriesLabel}
              </span>
            </div>

            {/* Category Filters */}
            <div className="mt-6 sm:mt-7 flex justify-center">
              <div className="inline-flex flex-wrap justify-center items-center gap-1 rounded-xl bg-[#FAFBFD] p-1.5 border border-slate-200">
                <button
                  type="button"
                  onClick={() => setSelectedCat('all')}
                  className={`px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    selectedCat === 'all'
                      ? 'bg-[#DF125E] text-white shadow-xs'
                      : 'text-[#0F1E46] hover:bg-white'
                  }`}
                >
                  {data.testimonials.filterAll}
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCat(cat)}
                    className={`px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      selectedCat === cat
                        ? 'bg-[#DF125E] text-white shadow-xs'
                        : 'text-[#0F1E46] hover:bg-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 2-Column Testimonials Grid */}
          <div className="mt-8 sm:mt-12 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8">
            {filtered.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl border border-[#DF125E]/15 bg-[#FDF5F8] p-5 sm:p-8 lg:p-9 flex flex-col justify-between shadow-[0_6px_24px_rgba(15,30,70,0.03)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-3 sm:mb-4">
                    <p className="text-xs sm:text-sm font-semibold text-[#DF125E]">
                      {item.procedure}
                    </p>
                    <span
                      aria-hidden="true"
                      className="font-serif-display text-4xl leading-none text-[#DF125E]/40 select-none"
                    >
                      “
                    </span>
                  </div>
                  <blockquote className="font-serif-display italic text-[17px] sm:text-xl text-[#0F1E46] leading-relaxed">
                    “{item.quote}”
                  </blockquote>
                </div>

                <p className="mt-5 sm:mt-6 pt-3.5 sm:pt-4 border-t border-[#DF125E]/15 text-xs sm:text-sm font-semibold text-[#0F1E46]/85">
                  — {item.author}
                </p>
              </article>
            ))}
          </div>

          {/* Bottom Consultation Callout */}
          <div className="mt-10 sm:mt-14 rounded-2xl bg-[#0F1E46] px-6 py-8 sm:px-12 sm:py-12 text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="font-serif-display text-xl sm:text-2xl lg:text-3xl font-bold">
                {data.pages.ctaBannerTitle}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-200 max-w-2xl">
                {data.pages.ctaBannerSub}
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenBooking}
              className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#DF125E] px-7 py-3 text-sm font-semibold text-white hover:bg-[#C40E51] transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start md:self-center"
            >
              <Calendar className="h-4 w-4 shrink-0" />
              <span>{data.hero.bookCta}</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
