import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Dr. Anbarasan Swamy',
    role: 'Managing Director, Swamy Healthcare Groups',
    quote: 'Dakshin Law Chambers defended our institution in a complex administrative appeal regarding land encroachment. Their trial preparation was incredibly meticulous, and Adv. Pillai argued with unparalleled authority at the High Court. Absolute professionals.',
    rating: 5,
    location: 'Chennai',
  },
  {
    name: 'Mrs. Selvi Jayakumar',
    role: 'Founder, Vettrivel Land Developers',
    quote: 'Vetting large joint-venture land parcels in Madurai Bench region was a high-risk task for us. Adv. Meera Krishnan validated our titles and cleared all RERA encumbrances with strategic partition deeds. Highly recommended for commercial real estate litigation.',
    rating: 5,
    location: 'Coimbatore',
  },
  {
    name: 'Mr. Ramesh K. Thiruvallur',
    role: 'CEO, Tech-Vantage Solutions (Fintech)',
    quote: 'When our company was served an arbitrary GST audit demand of Rs. 40 Crores, Dakshin Chambers corporate division stepped in immediately. They secured an absolute stay within days and resolved the entire dispute at NCLT. Exemplary representation.',
    rating: 5,
    location: 'Chennai',
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 8000);
    return () => clearInterval(timer);
  }, [index]);

  const handlePrev = () => {
    setDirection(-1);
    setIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir) => ({
      x: dir > 0 ? -100 : 100,
      opacity: 0,
    }),
  };

  return (
    <section id="testimonials" className="relative w-full bg-[#070708] py-24 md:py-32 border-b border-legal-gold/10 overflow-hidden">
      
      {/* Background soft glowing blur */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-legal-gold/2 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <p className="text-xs uppercase tracking-[0.3em] text-legal-gold font-bold mb-4 font-sans heading-gold-underline">
            CLIENTS ADVOCACY
          </p>
          <h2 className="text-3xl md:text-5xl font-serif text-white font-medium">
            Testimonials of Trust
          </h2>
          <p className="text-xs md:text-sm text-white/50 font-sans tracking-wide mt-4">
            Hear from our corporate partners and high-profile private clients regarding their courtroom trial experiences with Dakshin Chambers.
          </p>
        </div>

        {/* Carousel Slider */}
        <div className="relative min-h-[340px] flex items-center justify-center">
          
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={index}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="glass-panel p-8 md:p-12 rounded border border-legal-gold/15 shadow-luxury-dark relative w-full"
            >
              {/* Quote Mark Background Icon */}
              <Quote className="absolute top-8 right-8 w-16 h-16 text-legal-gold/5 pointer-events-none rotate-180" />

              {/* Star Ratings widget */}
              <div className="flex items-center gap-1 mb-6 text-legal-gold">
                {[...Array(testimonials[index].rating)].map((_, i) => (
                  <Star key={i} className="w-4.5 h-4.5 fill-current" />
                ))}
              </div>

              {/* Quote Block Text */}
              <p className="font-serif text-base md:text-lg italic text-white/90 leading-relaxed mb-8">
                "{testimonials[index].quote}"
              </p>

              {/* Reviewer Details */}
              <div className="flex items-center justify-between pt-6 border-t border-white/5">
                <div className="flex flex-col">
                  <span className="font-serif text-lg text-white font-semibold tracking-wide">
                    {testimonials[index].name}
                  </span>
                  <span className="text-[10px] uppercase tracking-widest text-legal-gold font-bold mt-1">
                    {testimonials[index].role}
                  </span>
                </div>
                <span className="text-[9px] uppercase tracking-widest text-white/45 bg-legal-black px-2.5 py-1 rounded border border-white/5">
                  {testimonials[index].location} Bench
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls buttons */}
          <div className="absolute -bottom-16 md:-bottom-20 left-1/2 -translate-x-1/2 flex items-center gap-4 z-10">
            <button
              onClick={handlePrev}
              className="w-10 h-10 rounded-full border border-white/10 hover:border-legal-gold text-white hover:text-legal-gold flex items-center justify-center bg-legal-charcoal/50 backdrop-blur-sm transition-all duration-300 focus:outline-none"
              aria-label="Previous Review"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            
            {/* Index dots */}
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === i ? 'bg-legal-gold w-6' : 'bg-white/20'
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="w-10 h-10 rounded-full border border-white/10 hover:border-legal-gold text-white hover:text-legal-gold flex items-center justify-center bg-legal-charcoal/50 backdrop-blur-sm transition-all duration-300 focus:outline-none"
              aria-label="Next Review"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
