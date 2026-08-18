import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TESTIMONIALS } from '../data/portfolioData';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

interface TestimonialsProps {
  darkMode: boolean;
}

export const Testimonials: React.FC<TestimonialsProps> = ({ darkMode }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isPaused]);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const current = TESTIMONIALS[currentIndex];

  return (
    <section id="testimonials" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-indigo-500">
            Endorsements
          </p>
          <h2 className={`text-3xl sm:text-4xl font-bold tracking-tight ${
            darkMode ? 'text-white' : 'text-zinc-900'
          }`}>
            Client & Team Testimonials
          </h2>
          <p className={`text-base ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
            Kind words from product directors, CTOs, and designers I've collaborated with.
          </p>
        </div>

        {/* Carousel Container */}
        <div 
          className="max-w-3xl mx-auto relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className={`p-8 sm:p-12 rounded-3xl border relative shadow-xl ${
                darkMode
                  ? 'bg-zinc-900/80 border-zinc-800'
                  : 'bg-white border-zinc-200'
              }`}
            >
              {/* Giant Watermark Quote Icon */}
              <Quote className="w-16 h-16 absolute top-6 right-6 text-indigo-500/10 pointer-events-none" />

              {/* Star Rating */}
              <div className="flex items-center space-x-1 mb-6 text-amber-400">
                {[...Array(current.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>

              {/* Review Content */}
              <blockquote className={`text-base sm:text-xl font-medium leading-relaxed mb-8 ${
                darkMode ? 'text-zinc-200' : 'text-zinc-800'
              }`}>
                "{current.content}"
              </blockquote>

              {/* Reviewer Details */}
              <div className="flex items-center space-x-4">
                <img
                  src={current.avatar}
                  alt={current.name}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-full object-cover border-2 border-indigo-500/50"
                />
                <div>
                  <h4 className={`text-base font-bold ${darkMode ? 'text-white' : 'text-zinc-900'}`}>
                    {current.name}
                  </h4>
                  <p className="text-xs text-indigo-500 font-semibold">
                    {current.role} • {current.company}
                  </p>
                </div>
              </div>

            </motion.div>
          </AnimatePresence>

          {/* Controls & Pagination Bar */}
          <div className="flex items-center justify-between mt-8">
            {/* Pagination Dots */}
            <div className="flex items-center space-x-2">
              {TESTIMONIALS.map((t, idx) => (
                <button
                  key={t.id}
                  id={`testimonial-dot-${idx}`}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === currentIndex
                      ? 'w-8 bg-indigo-600'
                      : 'w-2 bg-zinc-300 dark:bg-zinc-700 hover:bg-indigo-400'
                  }`}
                />
              ))}
            </div>

            {/* Prev / Next Arrows */}
            <div className="flex items-center space-x-2">
              <button
                id="testimonial-prev-btn"
                onClick={prevTestimonial}
                className={`p-2.5 rounded-xl border transition-colors ${
                  darkMode
                    ? 'bg-zinc-900 border-zinc-800 text-zinc-300 hover:bg-zinc-800'
                    : 'bg-white border-zinc-200 text-zinc-700 hover:bg-zinc-100 shadow-xs'
                }`}
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                id="testimonial-next-btn"
                onClick={nextTestimonial}
                className={`p-2.5 rounded-xl border transition-colors ${
                  darkMode
                    ? 'bg-zinc-900 border-zinc-800 text-zinc-300 hover:bg-zinc-800'
                    : 'bg-white border-zinc-200 text-zinc-700 hover:bg-zinc-100 shadow-xs'
                }`}
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
