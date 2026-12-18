import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function ClinicalFaqSection({ data }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="py-14 sm:py-20 lg:py-24 bg-white border-t border-slate-200/60">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
        <div className="text-center max-w-2xl mx-auto">
          <div className="flex items-center justify-center gap-3 sm:gap-5">
            <span className="hidden sm:block h-[1.5px] w-20 bg-gradient-to-r from-transparent via-[#DF125E]/50 to-[#DF125E]" />
            <h2 className="font-serif-display text-[26px] sm:text-3xl lg:text-[34px] font-bold text-[#0F1E46] tracking-tight">
              {data.faq.heading}
            </h2>
            <span className="hidden sm:block h-[1.5px] w-20 bg-gradient-to-l from-transparent via-[#DF125E]/50 to-[#DF125E]" />
          </div>
          <p className="mt-2.5 sm:mt-3 text-[15px] sm:text-base text-[#0F1E46]/80">
            {data.faq.subtitle}
          </p>
        </div>

        <div className="mt-8 sm:mt-10 divide-y divide-slate-200 border-y border-slate-200">
          {data.faq.items.map((item, idx) => {
            const isOpen = idx === openIndex;
            return (
              <div key={idx} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 text-left py-1 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DF125E] rounded-md"
                >
                  <span className="text-base sm:text-lg font-semibold text-[#0F1E46] group-hover:text-[#DF125E] transition-colors">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#DF125E] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-3 pr-8 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
