import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Loader({ onFinish }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer1 = setTimeout(() => setStep(1), 1200); // Shift to Sanskrit maxim
    const timer2 = setTimeout(() => setStep(2), 2600); // Shifting to main logo
    const timer3 = setTimeout(() => {
      if (onFinish) onFinish();
    }, 4200); // Final finish

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [onFinish]);

  return (
    <div className="fixed inset-0 bg-[#070708] z-[99999] flex flex-col items-center justify-center overflow-hidden">
      {/* Background soft golden glow spot */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-legal-gold/5 rounded-full blur-[150px]" />

      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.div
            key="chambers"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="text-center px-4"
          >
            <p className="text-xs uppercase tracking-[0.4em] text-legal-gold/60 mb-2 font-sans font-medium">ESTABLISHED 2001</p>
            <h1 className="text-3xl md:text-5xl font-serif text-white font-medium">
              DAKSHIN LAW CHAMBERS
            </h1>
            <div className="w-12 h-[1px] bg-legal-gold/40 mx-auto mt-4" />
          </motion.div>
        )}

        {step === 1 && (
          <motion.div
            key="maxim"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="text-center px-4"
          >
            <p className="text-base md:text-lg font-serif italic text-legal-gold font-medium mb-3">
              "தர்மத்தைக் காப்பவர்களை, தர்மமே காக்கும்"
            </p>
            <p className="text-xs md:text-sm uppercase tracking-[0.25em] text-white/80 font-sans font-light">
              Justice protects those who protect it.
            </p>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="logo"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-center flex flex-col items-center px-4"
          >
            {/* Elegant scales of justice SVG emblem */}
            <motion.div
              initial={{ rotate: -10, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 1, type: 'spring' }}
              className="mb-6 w-20 h-20 text-legal-gold flex items-center justify-center"
            >
              <svg className="w-16 h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v17M12 3L7 8h10L12 3zM4 11h6M3 13c0 2.5 1.5 4.5 3 4.5s3-2 3-4.5M14 11h6M15 13c0 2.5 1.5 4.5 3 4.5s3-2 3-4.5" />
              </svg>
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-2xl md:text-3xl font-serif text-white tracking-wide"
            >
              DAKSHIN CHAMBERS
            </motion.h2>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-legal-gold mt-2 font-medium"
            >
              Advocates & Solicitors
            </motion.span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Luxury Loading Progress Bar at bottom */}
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 w-48 h-[1px] bg-white/10 overflow-hidden">
        <motion.div
          initial={{ left: '-100%' }}
          animate={{ left: '100%' }}
          transition={{ duration: 4.2, ease: 'easeInOut' }}
          className="absolute top-0 bottom-0 w-24 bg-gradient-to-r from-transparent via-legal-gold to-transparent"
        />
      </div>
    </div>
  );
}
