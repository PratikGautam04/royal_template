import React, { useState } from 'react';
import { TESTIMONIALS } from '../data/royaleData';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? TESTIMONIALS.length - 1 : prev - 1,
    );
  };

  const next = () => {
    setCurrentIndex((prev) =>
      prev === TESTIMONIALS.length - 1 ? 0 : prev + 1,
    );
  };

  const current = TESTIMONIALS[currentIndex];

  return (
    <section
      id="testimonials"
      className="py-20 lg:py-28 bg-[#F4F1EA] text-[#121212] border-b border-black/10 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-black/10 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-6 h-[1px] bg-[#9E4F36]" />
              <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#9E4F36] font-semibold">
                ARCHITECTURAL ENDORSEMENTS
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-[#121212]">
              TESTED IN DAILY SHOWROOM REALITY.
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={prev}
              className="p-3 border border-black/20 hover:border-black hover:bg-black hover:text-white transition-colors cursor-pointer"
              aria-label="Previous endorsement"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={next}
              className="p-3 border border-black/20 hover:border-black hover:bg-black hover:text-white transition-colors cursor-pointer"
              aria-label="Next endorsement"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="relative min-h-[220px] flex flex-col justify-between py-4">
          <Quote className="w-10 h-10 text-[#9E4F36]/30 mb-6" />

          <blockquote className="text-2xl sm:text-3xl lg:text-4xl font-light text-[#121212] leading-[1.3] tracking-tight max-w-4xl">
            “{current.quote}”
          </blockquote>

          <div className="mt-12 pt-6 border-t border-black/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-lg font-bold uppercase tracking-tight text-[#121212]">
                {current.author}
              </div>
              <div className="text-xs font-mono uppercase tracking-wider text-neutral-600 mt-0.5">
                {current.designation} ·{' '}
                <span className="font-semibold text-[#9E4F36]">
                  {current.company}
                </span>
              </div>
            </div>

            <div className="text-xs font-mono text-neutral-500 uppercase tracking-widest">
              CITY: {current.location}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
