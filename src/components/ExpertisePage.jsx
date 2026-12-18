import React from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Calendar, ChevronRight } from 'lucide-react';
import { ExpertiseIcon } from './MedicalIcons.jsx';

export default function ExpertisePage({
  data,
  activeItem,
  onSelectExpertise,
  onBackHome,
  onBookSpecialty,
}) {
  const item = activeItem || data.expertise.items[0];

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
            <span className="font-medium text-slate-700">{data.pages.expertiseBreadcrumb}</span>
            <ChevronRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
            <span className="font-semibold text-[#DF125E]">{item.title}</span>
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

      {/* Specialty Details Section */}
      <section className="py-10 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-start">
            {/* Main Content */}
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3.5 sm:gap-4">
                <div className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-2xl bg-[#FDF2F6] border border-[#DF125E]/15 shrink-0">
                  <ExpertiseIcon id={item.id} className="h-10 w-10 sm:h-12 sm:w-12" />
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-semibold text-[#DF125E]">
                    {data.pages.expertiseBreadcrumb}
                  </p>
                  <h1 className="font-serif-display text-[26px] sm:text-3xl lg:text-4xl font-bold text-[#0F1E46] mt-0.5 leading-tight">
                    {item.title}
                  </h1>
                </div>
              </div>

              <p className="mt-5 sm:mt-6 text-[15px] sm:text-lg text-slate-700 leading-relaxed">
                {item.detailSummary}
              </p>

              <div className="mt-7 sm:mt-8 rounded-2xl border border-[#DF125E]/15 bg-[#FDF5F8] p-5 sm:p-8 lg:p-9">
                <h2 className="font-serif-display text-xl sm:text-2xl font-bold text-[#0F1E46] mb-4 sm:mb-5">
                  {data.modals.conditionsTreated}
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  {item.conditions.map((cond, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 rounded-xl bg-white p-3.5 sm:p-4 text-sm sm:text-[15px] font-medium text-[#0F1E46] shadow-xs"
                    >
                      <CheckCircle2 className="h-5 w-5 text-[#DF125E] shrink-0 mt-0.5" />
                      <span>{cond}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 sm:mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onBookSpecialty(item.title)}
                  className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#DF125E] px-7 py-3 text-sm font-semibold text-white shadow-md shadow-[#DF125E]/20 hover:bg-[#C40E51] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Calendar className="h-4 w-4 shrink-0" />
                  <span>{data.modals.bookConsultation}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </button>
              </div>
            </div>

            {/* Sidebar: Switch Other Specialties */}
            <aside className="lg:col-span-4 rounded-2xl border border-slate-200 bg-[#FAFBFD] p-5 sm:p-7">
              <h2 className="font-serif-display text-xl font-bold text-[#0F1E46] mb-4">
                {data.pages.otherSpecialties}
              </h2>
              <div className="space-y-3">
                {data.expertise.items.map((exp) => {
                  const isCurrent = exp.id === item.id;
                  return (
                    <button
                      key={exp.id}
                      type="button"
                      onClick={() => onSelectExpertise(exp)}
                      className={`w-full flex items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left transition-colors cursor-pointer ${
                        isCurrent
                          ? 'border-[#DF125E] bg-[#FDF2F6] text-[#DF125E]'
                          : 'border-slate-200 bg-white text-[#0F1E46] hover:border-[#DF125E]/40'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <ExpertiseIcon id={exp.id} className="h-8 w-8 shrink-0" />
                        <div className="min-w-0">
                          <p className="text-sm font-bold truncate">{exp.title}</p>
                          <p className="text-xs text-slate-500 truncate">{exp.desc}</p>
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0" />
                    </button>
                  );
                })}
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
