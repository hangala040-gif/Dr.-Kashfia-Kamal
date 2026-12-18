import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  GraduationCap,
  Contact2,
  BriefcaseMedical,
  MapPin,
  Award,
  CheckCircle2,
  Calendar,
  ChevronRight,
} from 'lucide-react';
import { PORTRAIT_IMAGE_PATH } from '../data/doctorProfile.js';
import { BrainLogoMark, ExpertiseIcon } from './MedicalIcons.jsx';

export default function AboutPage({
  data,
  onBackHome,
  onOpenBooking,
  onSelectExpertise,
  onOpenChambers,
}) {
  const [imgError, setImgError] = useState(false);
  const fullBio = data.about.fullBio;

  const iconMap = {
    education: GraduationCap,
    bmdc: Contact2,
    position: BriefcaseMedical,
    consultation: MapPin,
  };

  return (
    <div className="bg-white">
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
            <span className="font-semibold text-[#DF125E]">{data.pages.aboutBreadcrumb}</span>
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

      {/* Page Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#F9FAFD] via-white to-[#FDF2F6] border-b border-slate-200/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-10 sm:py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 items-center">
            <div className="lg:col-span-4 flex justify-center lg:justify-start">
              {!imgError ? (
                <div className="w-full max-w-[240px] sm:max-w-[320px] overflow-hidden rounded-2xl border border-[#DF125E]/20 bg-white shadow-[0_12px_36px_rgba(15,30,70,0.08)]">
                  <img
                    src={PORTRAIT_IMAGE_PATH}
                    alt={data.hero.portraitAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full aspect-[4/4.4] object-cover object-top"
                  />
                </div>
              ) : (
                <div className="flex aspect-[4/4.4] w-full max-w-[240px] sm:max-w-[320px] flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-8 text-center">
                  <BrainLogoMark className="h-14 w-14 mb-3" />
                  <p className="font-serif-display text-lg font-bold text-[#0F1E46]">{data.hero.name}</p>
                </div>
              )}
            </div>

            <div className="lg:col-span-8">
              <p className="text-xs sm:text-sm font-medium text-[#DF125E] mb-2 sm:mb-3">{fullBio.subtitle}</p>
              <h1 className="font-serif-display text-[28px] sm:text-4xl lg:text-[48px] font-bold text-[#0F1E46] leading-tight">
                {data.about.heading}
              </h1>
              <p className="mt-4 sm:mt-5 text-[15px] sm:text-lg text-slate-700 leading-relaxed max-w-3xl">
                {data.about.bio}
              </p>

              <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#DF125E] px-7 py-3 text-sm font-semibold text-white shadow-md shadow-[#DF125E]/20 hover:bg-[#C40E51] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Calendar className="h-4 w-4 shrink-0" />
                  <span>{data.hero.bookCta}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </button>
                <button
                  type="button"
                  onClick={onOpenChambers}
                  className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#0F1E46]/20 bg-white px-6 py-3 text-sm font-semibold text-[#0F1E46] hover:border-[#DF125E] hover:text-[#DF125E] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <MapPin className="h-4 w-4 shrink-0 text-[#DF125E]" />
                  <span>{data.chambers.seeMoreBtn}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Biography, Milestones & Clinical Sidebar */}
      <section className="py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left 8 Columns: Narrative, Milestones & Focus */}
            <div className="lg:col-span-8 space-y-12">
              <div className="space-y-5 text-base sm:text-[17px] text-slate-700 leading-relaxed">
                {fullBio.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {/* Education & Clinical Milestones */}
              <div className="pt-8 border-t border-slate-200">
                <div className="flex items-center gap-2.5 mb-5">
                  <GraduationCap className="h-5 w-5 text-[#DF125E]" />
                  <h2 className="font-serif-display text-2xl sm:text-[28px] font-bold text-[#0F1E46]">
                    {fullBio.milestonesTitle}
                  </h2>
                </div>

                <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-[#FAFBFD] px-6 sm:px-8">
                  {fullBio.milestones.map((m, idx) => (
                    <div
                      key={idx}
                      className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                    >
                      <span className="sm:col-span-4 text-xs sm:text-sm font-semibold text-[#DF125E]">
                        {m.period}
                      </span>
                      <div className="sm:col-span-8">
                        <h3 className="text-base sm:text-lg font-bold text-[#0F1E46]">{m.title}</h3>
                        <p className="text-sm text-slate-600 mt-1">{m.org}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Clinical & Academic Commitments */}
              <div className="pt-8 border-t border-slate-200">
                <div className="flex items-center gap-2.5 mb-5">
                  <Award className="h-5 w-5 text-[#DF125E]" />
                  <h2 className="font-serif-display text-2xl sm:text-[28px] font-bold text-[#0F1E46]">
                    {fullBio.focusTitle}
                  </h2>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {fullBio.focusPoints.map((pt, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 rounded-xl border border-slate-200/90 bg-white p-5 text-sm sm:text-[15px] text-slate-700 leading-relaxed"
                    >
                      <CheckCircle2 className="h-5 w-5 text-[#DF125E] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right 4 Columns: Credentials & Quick Specialty Links */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="rounded-2xl border border-[#DF125E]/15 bg-[#FDF2F6] p-7 space-y-5">
                <h3 className="font-serif-display text-xl font-bold text-[#0F1E46]">
                  {data.pages.primaryChamberSummary}
                </h3>
                <div className="space-y-4">
                  {data.about.credentials.map((cred) => {
                    const Icon = iconMap[cred.id] || GraduationCap;
                    return (
                      <div key={cred.id} className="flex items-start gap-3.5">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#DF125E] shadow-xs">
                          <Icon className="h-4 w-4" />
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

              <div className="rounded-2xl border border-slate-200 bg-white p-7">
                <h3 className="font-serif-display text-xl font-bold text-[#0F1E46] mb-4">
                  {data.pages.quickSpecialtiesTitle}
                </h3>
                <div className="space-y-2.5">
                  {data.expertise.items.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectExpertise(item)}
                      className="w-full flex items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-[#FAFBFD] px-4 py-3 text-left hover:border-[#DF125E]/40 hover:bg-[#FDF2F6] transition-colors cursor-pointer group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <ExpertiseIcon id={item.id} className="h-7 w-7 shrink-0" />
                        <span className="text-sm font-semibold text-[#0F1E46] group-hover:text-[#DF125E] truncate">
                          {item.title}
                        </span>
                      </div>
                      <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-[#DF125E] shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
