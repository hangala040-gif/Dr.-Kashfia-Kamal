import React, { useState, useEffect } from 'react';
import { Expand, X, ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';

export default function GallerySection({ data }) {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [brokenIds, setBrokenIds] = useState({});
  const items = data.gallery.items;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % items.length);
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + items.length) % items.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, items.length]);

  const activePhoto = lightboxIndex !== null ? items[lightboxIndex] : null;

  return (
    <section id="gallery" className="py-14 sm:py-20 lg:py-28 bg-white border-t border-slate-200/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Centered Header with Tapering Pink Rules */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="flex items-center justify-center gap-3 sm:gap-5">
            <span className="hidden sm:block h-[1.5px] w-24 bg-gradient-to-r from-transparent via-[#DF125E]/50 to-[#DF125E]" />
            <h2 className="font-serif-display text-[26px] sm:text-3xl lg:text-[36px] font-bold text-[#0F1E46] tracking-tight">
              {data.gallery.heading}
            </h2>
            <span className="hidden sm:block h-[1.5px] w-24 bg-gradient-to-l from-transparent via-[#DF125E]/50 to-[#DF125E]" />
          </div>
          <p className="mt-2.5 sm:mt-3 text-[15px] sm:text-lg text-[#0F1E46]/80">
            {data.gallery.subtitle}
          </p>
        </div>

        {/* Editorial Bento Gallery Grid */}
        <div className="mt-8 sm:mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 sm:gap-6">
          {items.map((item, idx) => {
            const colSpanClass = idx < 2 ? 'lg:col-span-3' : 'lg:col-span-2';
            const isBroken = brokenIds[item.id];

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className={`${colSpanClass} group text-left rounded-2xl border border-slate-200/90 bg-white overflow-hidden shadow-[0_4px_20px_rgba(15,30,70,0.03)] transition-all duration-150 hover:border-[#DF125E]/45 hover:shadow-[0_10px_28px_rgba(223,18,94,0.08)] flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DF125E]`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4F6FA]">
                  {!isBroken ? (
                    <img
                      src={item.image}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      onError={() => setBrokenIds((prev) => ({ ...prev, [item.id]: true }))}
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-slate-500">
                      <ImageIcon className="h-8 w-8 mb-2 text-[#DF125E]" />
                      <span className="text-xs font-medium">{item.title}</span>
                    </div>
                  )}

                  {/* Always subtly visible on mobile touch, crisp hover on desktop */}
                  <div className="pointer-events-none absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#0F1E46]/75 text-white opacity-90 sm:opacity-0 transition-opacity duration-150 group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </div>
                </div>

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs text-[#DF125E] font-medium">
                      {item.category} <span aria-hidden="true">·</span>{' '}
                      <span className="text-slate-500">{item.meta}</span>
                    </p>
                    <h3 className="mt-1.5 font-serif-display text-lg sm:text-xl font-bold text-[#0F1E46] group-hover:text-[#DF125E] transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#091024]/88 p-3 sm:p-6 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label={data.modals.close}
              className="absolute right-3 top-3 sm:right-4 sm:top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-[#0F1E46]/85 text-white hover:bg-[#DF125E] transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative bg-[#0B111C] flex items-center justify-center max-h-[52vh] sm:max-h-[62vh] overflow-hidden">
              <img
                src={activePhoto.image}
                alt={activePhoto.title}
                referrerPolicy="no-referrer"
                className="max-h-[52vh] sm:max-h-[62vh] w-full object-contain"
              />

              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((prev) => (prev - 1 + items.length) % items.length)
                }
                aria-label="Previous photo"
                className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-[#0F1E46]/80 text-white hover:bg-[#DF125E] transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={() => setLightboxIndex((prev) => (prev + 1) % items.length)}
                aria-label="Next photo"
                className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-[#0F1E46]/80 text-white hover:bg-[#DF125E] transition-colors cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="p-5 sm:p-8 flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-4">
              <div>
                <p className="text-xs font-medium text-[#DF125E]">
                  {activePhoto.category} <span aria-hidden="true">·</span>{' '}
                  <span className="text-slate-500">{activePhoto.meta}</span>
                </p>
                <h3
                  id="lightbox-title"
                  className="mt-1 font-serif-display text-lg sm:text-2xl font-bold text-[#0F1E46]"
                >
                  {activePhoto.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-slate-700 leading-relaxed max-w-2xl">
                  {activePhoto.description}
                </p>
              </div>

              <span className="font-mono text-xs font-semibold text-slate-500 tabular-nums shrink-0">
                {lightboxIndex + 1} / {items.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
