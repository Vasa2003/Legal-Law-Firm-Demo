import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown, Calendar, Award } from 'lucide-react';

const stats = [
  { value: 1850, label: 'Cases Resolved', suffix: '+' },
  { value: 25, label: 'Years Experience', suffix: '+' },
  { value: 99, label: 'Success Ratio', suffix: '%' },
  { value: 1400, label: 'Trusted Clients', suffix: '+' },
];

function StatCounter({ value, suffix, label }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = parseInt(value);
    if (start === end) return;

    let totalDuration = 2000;
    let incrementTime = Math.abs(Math.floor(totalDuration / end));
    if (incrementTime < 10) incrementTime = 10; // Capped for performance

    const timer = setInterval(() => {
      start += Math.ceil(end / 100); // Dynamic step increment
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <div className="flex flex-col items-center justify-center text-center p-4">
      <div className="text-3xl md:text-5xl font-serif text-gold-gradient font-bold tracking-tight select-none">
        {count}{suffix}
      </div>
      <div className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-white/50 mt-2 font-semibold">
        {label}
      </div>
    </div>
  );
}

export default function Hero() {
  const { scrollY } = useScroll();
  
  // Create beautiful parallax transform offsets
  const backgroundY = useTransform(scrollY, [0, 800], [0, 250]);
  const textY = useTransform(scrollY, [0, 800], [0, -100]);
  const opacityFade = useTransform(scrollY, [0, 600], [1, 0]);

  const handleScrollDown = (e) => {
    e.preventDefault();
    const element = document.getElementById('about');
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="home" className="relative w-full min-h-screen flex flex-col justify-between bg-[#070708] overflow-hidden pt-24 md:pt-0">
      
      {/* Background Cinematic Image Panel with Parallax */}
      <motion.div
        style={{ y: backgroundY }}
        className="absolute inset-0 z-0 bg-cover bg-center select-none pointer-events-none filter brightness-50"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/courtroom_scales.png')" }}
        />
        {/* Luxury Vignette and Color Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#070708] via-[#070708]/70 to-[#070708]/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070708] via-transparent to-[#070708]" />
      </motion.div>

      {/* Floating particles to add depth */}
      <div className="absolute inset-0 z-[1] pointer-events-none opacity-30">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full bg-legal-gold"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -60, 0],
              x: [0, Math.random() * 30 - 15, 0],
              opacity: [0.1, 0.7, 0.1],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: 8 + Math.random() * 8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Main Core Showcase Info Panel */}
      <motion.div
        style={{ y: textY, opacity: opacityFade }}
        className="max-w-7xl mx-auto px-6 md:px-12 z-10 flex-grow flex flex-col justify-center mt-8 md:mt-16 w-full text-center md:text-left"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-legal-gold/20 bg-legal-charcoal/40 backdrop-blur-sm mb-6 max-w-fit mx-auto md:mx-0">
          <Award className="w-4 h-4 text-legal-gold" />
          <span className="text-[10px] tracking-[0.2em] font-sans font-bold uppercase text-white/90">
            Tamil Nadu's Elite Legal Counsel
          </span>
        </div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl sm:text-5xl md:text-7xl font-serif text-white font-medium leading-[1.1] mb-6"
        >
          Prestige. Integrity. <br />
          <span className="text-gold-gradient font-semibold">Uncompromising advocacy.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 0.7, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-sm md:text-lg text-white font-light tracking-wide max-w-2xl leading-relaxed mb-10 mx-auto md:mx-0"
        >
          Dakshin Law Chambers delivers premium dispute representation and advisory services across India. Dedicated to protecting your legacy with sophisticated legal strategies and unparalleled trial advocacy.
        </motion.p>

        {/* Buttons Action Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
        >
          <a
            href="#booking"
            className="px-8 py-4 rounded bg-gold-gradient hover:bg-size-200 text-legal-black font-sans text-xs uppercase tracking-[0.2em] font-bold transition-all duration-500 shadow-luxury-gold flex items-center justify-center gap-2"
          >
            <Calendar className="w-4 h-4" /> Book Consultation
          </a>
          <a
            href="#booking"
            className="px-8 py-4 rounded border border-white/20 hover:border-legal-gold text-white hover:text-legal-gold bg-[#070708]/40 backdrop-blur-sm font-sans text-xs uppercase tracking-[0.2em] font-bold transition-all duration-500 flex items-center justify-center"
          >
            Free Case Assessment
          </a>
        </motion.div>
      </motion.div>

      {/* Stats Counter Bar overlay */}
      <div className="z-10 bg-[#070708]/90 backdrop-blur-md border-t border-legal-gold/15 py-6">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-2 md:grid-cols-4 gap-6 divide-y md:divide-y-0 md:divide-x divide-legal-gold/10">
          {stats.map((stat, i) => (
            <StatCounter
              key={i}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
            />
          ))}
        </div>
      </div>

      {/* Premium Scroll Down Tag (Desktop only) */}
      <div className="absolute right-12 bottom-36 z-10 hidden lg:flex flex-col items-center gap-4">
        <span className="text-[9px] uppercase tracking-[0.3em] text-white/40 rotate-90 origin-right translate-x-3.5 select-none font-bold">
          Scroll to explore
        </span>
        <a
          href="#about"
          onClick={handleScrollDown}
          className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-legal-gold hover:border-legal-gold/40 transition-all duration-300 shadow-luxury-glow"
        >
          <ChevronDown className="w-5 h-5 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
