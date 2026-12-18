import React, { useState } from 'react';
import { Calendar, ArrowRight, Play } from 'lucide-react';
import { PORTRAIT_IMAGE_PATH } from '../data/doctorProfile.js';
import { BrainLogoMark } from './MedicalIcons.jsx';

export default function Hero({ data, onOpenBooking, onOpenIntro }) {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-r from-[#F9FAFD] via-[#FFFFFF] to-[#F3F5FA]"
    >
      {/* Sweeping pink silk ribbon wave on the far left edge matching mockup */}
      <svg
        viewBox="0 0 180 560"
        fill="none"
        className="pointer-events-none absolute left-0 top-0 h-full w-8 sm:w-20 lg:w-36"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 0H54C16 145 96 290 36 560H0V0Z"
          fill="url(#pinkLeftRibbon)"
        />
        <path
          d="M12 0C22 150 96 295 48 560"
          stroke="#FFFFFF"
          strokeOpacity="0.45"
          strokeWidth="2"
        />
        <defs>
          <linearGradient id="pinkLeftRibbon" x1="0" y1="0" x2="72" y2="560" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FADCE7" />
            <stop offset="0.52" stopColor="#EE5A8E" />
            <stop offset="1" stopColor="#DF125E" />
          </linearGradient>
        </defs>
      </svg>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 pt-10 pb-0 sm:pt-14 lg:pt-20 lg:min-h-[580px] flex items-end">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 sm:gap-10 lg:gap-8 w-full">
          {/* Left Column: Hero Typography & CTAs */}
          <div className="lg:col-span-6 pb-4 sm:pb-10 lg:pb-20 pl-5 sm:pl-6 lg:pl-8 z-10">
            <p className="text-xs sm:text-sm font-medium text-[#DF125E] tracking-wide mb-3 sm:mb-5">
              {data.hero.kicker}
            </p>

            <h1 className="font-serif-display text-[34px] sm:text-5xl lg:text-[62px] font-bold tracking-tight text-[#0F1E46] leading-[1.1] [text-wrap:balance]">
              {data.hero.name}
              <span className="mt-1.5 sm:mt-2 block text-xl sm:text-3xl lg:text-[38px] font-semibold text-[#DF125E]">
                {data.hero.role}
              </span>
            </h1>

            <p className="mt-4 sm:mt-6 max-w-lg text-[15px] sm:text-lg lg:text-xl text-[#0F1E46]/85 leading-relaxed [text-wrap:balance]">
              {data.hero.summary}
            </p>

            <div className="mt-7 sm:mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-6">
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="inline-flex min-h-[48px] sm:min-h-[52px] w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#DF125E] px-7 sm:px-8 py-3 text-sm sm:text-base font-semibold text-white shadow-md shadow-[#DF125E]/20 transition-all duration-150 hover:bg-[#C40E51] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DF125E] focus-visible:ring-offset-2"
              >
                <Calendar className="h-4 w-4 shrink-0" />
                <span>{data.hero.bookCta}</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>

              <button
                type="button"
                onClick={onOpenIntro}
                className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center sm:justify-start gap-3 text-sm sm:text-base font-semibold text-[#0F1E46] transition-colors duration-150 hover:text-[#DF125E] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DF125E] rounded-full border border-slate-200 sm:border-transparent px-4 sm:px-0 sm:pr-2 bg-white/80 sm:bg-transparent"
              >
                <span className="flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-[#DF125E]/25 bg-[#FDF2F6] text-[#DF125E]">
                  <Play className="h-3.5 w-3.5 sm:h-4 sm:w-4 fill-current ml-0.5" />
                </span>
                <span>{data.hero.introCta}</span>
              </button>
            </div>
          </div>

          {/* Right Column: Seamless Portrait Blend */}
          <div className="lg:col-span-6 flex items-end justify-center lg:justify-end relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-6 top-6 bottom-0 rounded-t-full bg-gradient-to-b from-[#E9EFF8]/60 via-[#F6F8FC]/40 to-transparent blur-2xl"
            />

            {!imgError ? (
              <div className="relative w-full max-w-[330px] sm:max-w-[490px] lg:max-w-[580px] flex justify-center lg:justify-end">
                <img
                  src={PORTRAIT_IMAGE_PATH}
                  alt={data.hero.portraitAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-[330px] sm:h-[460px] lg:h-[530px] object-cover object-top mix-blend-multiply"
                />
              </div>
            ) : (
              <div className="flex h-[320px] sm:h-[420px] w-full max-w-md flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-8 text-center mb-8">
                <BrainLogoMark className="h-14 w-14 mb-3" />
                <p className="font-serif-display text-xl font-bold text-[#0F1E46]">
                  {data.hero.name}
                </p>
                <p className="mt-1 text-sm text-[#DF125E]">{data.hero.role}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
