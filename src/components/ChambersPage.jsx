import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  Clock,
  Building2,
  FileCheck2,
  ChevronRight,
} from 'lucide-react';

export default function ChambersPage({ data, onBackHome, onBookChamber }) {
  const [filter, setFilter] = useState('all');

  const filtered =
    filter === 'all'
      ? data.chambers.items
      : data.chambers.items.filter((c) => c.category === filter);

  return (
    <div className="bg-[#FAFBFD] min-h-[75vh]">
      {/* Top Breadcrumb & Back Bar */}
      <div className="border-b border-slate-200/80 bg-white">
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
            <span className="font-semibold text-[#DF125E]">{data.pages.chambersBreadcrumb}</span>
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
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto">
            <div className="flex items-center justify-center gap-3 sm:gap-5">
              <span className="hidden sm:block h-[1.5px] w-24 bg-gradient-to-r from-transparent via-[#DF125E]/50 to-[#DF125E]" />
              <h1 className="font-serif-display text-[26px] sm:text-4xl lg:text-[42px] font-bold text-[#0F1E46] tracking-tight">
                {data.chambers.allModalTitle}
              </h1>
              <span className="hidden sm:block h-[1.5px] w-24 bg-gradient-to-l from-transparent via-[#DF125E]/50 to-[#DF125E]" />
            </div>
            <p className="mt-2.5 sm:mt-3 text-[15px] sm:text-lg text-[#0F1E46]/80">
              {data.chambers.allModalSub}
            </p>

            {/* Filter Tabs */}
            <div className="mt-6 sm:mt-8 inline-flex flex-wrap justify-center items-center gap-1 rounded-xl bg-white p-1.5 border border-slate-200 shadow-xs">
              {[
                { id: 'all', label: data.chambers.filterAll },
                { id: 'evening', label: data.chambers.filterEvening },
                { id: 'hospital', label: data.chambers.filterHospital },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    filter === tab.id
                      ? 'bg-[#DF125E] text-white shadow-xs'
                      : 'text-[#0F1E46] hover:bg-[#FAFBFD]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* All Chambers 2-Column Grid */}
          <div className="mt-8 sm:mt-12 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8">
            {filtered.map((chamber) => (
              <article
                key={chamber.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-8 lg:p-9 shadow-[0_6px_24px_rgba(15,30,70,0.03)] transition-colors duration-150 hover:border-[#DF125E]/40"
              >
                <div>
                  <p className="text-xs font-semibold text-[#DF125E]">{chamber.type}</p>
                  <h2 className="mt-1.5 font-serif-display text-xl sm:text-2xl font-bold text-[#0F1E46] leading-snug">
                    {chamber.name}
                  </h2>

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
                    className="inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#0F1E46] px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#DF125E] cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>{data.chambers.bookHereBtn}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Patient Preparation Strip */}
          <div className="mt-10 sm:mt-14 rounded-2xl border border-[#DF125E]/15 bg-[#FDF2F6] p-6 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5">
                <div className="flex items-center gap-2.5 text-[#DF125E] mb-2">
                  <FileCheck2 className="h-5 w-5" />
                  <span className="text-xs font-semibold">{data.contactSection.regValue}</span>
                </div>
                <h2 className="font-serif-display text-2xl sm:text-[28px] font-bold text-[#0F1E46]">
                  {data.pages.prepTitle}
                </h2>
                <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                  {data.pages.prepSubtitle}
                </p>
              </div>
              <div className="lg:col-span-7">
                <ul className="space-y-3">
                  {data.contactSection.checklist.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 rounded-xl bg-white/80 px-4 py-3 text-sm text-[#0F1E46]"
                    >
                      <span className="mt-2 h-2 w-2 rounded-full bg-[#DF125E] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
