import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, X, ShieldAlert, Award, Volume2, VolumeX } from 'lucide-react';

export default function VideoIntro() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className="relative w-full bg-[#070708] py-24 md:py-32 border-b border-legal-gold/10 overflow-hidden">
      
      {/* Background radial elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-legal-gold/2 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <p className="text-xs uppercase tracking-[0.3em] text-legal-gold font-bold mb-4 font-sans heading-gold-underline">
            CHAMBERS INTRO
          </p>
          <h2 className="text-3xl md:text-5xl font-serif text-white font-medium">
            Watch Our Institutional Briefing
          </h2>
          <p className="text-xs md:text-sm text-white/50 font-sans tracking-wide mt-4">
            A comprehensive overview of our trial philosophies, case preparation pipelines, and HNW dispute mitigation processes.
          </p>
        </div>

        {/* Video Card Container */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative max-w-5xl mx-auto aspect-[16/9] rounded overflow-hidden border border-legal-gold/20 shadow-luxury-dark group cursor-pointer"
          onClick={() => setIsPlaying(true)}
        >
          {/* Background image preview */}
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
            style={{ backgroundImage: "url('/images/courtroom_scales.png')" }}
          />
          {/* Rich Vignette Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-legal-black via-legal-black/55 to-transparent transition-opacity duration-500 group-hover:opacity-80" />

          {/* Golden border frame */}
          <div className="absolute inset-0 border border-legal-gold/10 group-hover:border-legal-gold/40 transition-colors duration-500 pointer-events-none" />

          {/* Play Button Widget */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 sm:gap-4 z-10">
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full bg-legal-black/70 backdrop-blur-sm border-2 border-legal-gold text-legal-gold flex items-center justify-center transition-all duration-300 group-hover:bg-legal-gold group-hover:text-legal-black shadow-luxury-gold relative"
            >
              {/* Outer pulsing gold waves */}
              <span className="absolute inset-0 rounded-full border border-legal-gold/30 animate-ping group-hover:animate-none" />
              <Play className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 fill-current ml-1" />
            </motion.div>
            
            <span className="text-[9px] sm:text-[10px] md:text-xs uppercase tracking-[0.3em] text-white/80 font-sans font-bold group-hover:text-legal-gold transition-colors">
              Play Presentation Video
            </span>
          </div>

          {/* Bottom Branding Tag (Hidden on mobile screens to prevent overlap) */}
          <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8 z-10 hidden sm:flex items-center gap-3">
            <Award className="w-6 h-6 text-legal-gold" />
            <div className="flex flex-col">
              <span className="text-xs font-serif text-white font-semibold">DAKSHIN CHAMBERS MOCKUP</span>
              <span className="text-[9px] font-sans text-white/50 uppercase tracking-widest">Trial Strategy Briefing • 3 mins</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Immersive Video Modal Overlay */}
      <AnimatePresence>
        {isPlaying && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.9 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsPlaying(false)}
              className="absolute inset-0 bg-[#070708]/95 backdrop-blur-md cursor-pointer"
            />

            {/* Video Box Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-5xl aspect-[16/9] bg-black border border-legal-gold/30 rounded shadow-luxury-dark z-10 overflow-hidden"
            >
              {/* Close Button */}
              <button
                onClick={() => setIsPlaying(false)}
                className="absolute top-4 right-4 z-20 text-white/60 hover:text-legal-gold focus:outline-none p-1 border border-white/10 rounded bg-black/60 backdrop-blur-sm transition-colors"
                aria-label="Close video player"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Professional presentation video loop */}
              <iframe
                className="w-full h-full border-0"
                src="https://www.youtube.com/embed/Jm3XjUa_Wb0?autoplay=1&mute=1&controls=1&loop=1&playlist=Jm3XjUa_Wb0"
                title="Advocacy and Court Craft Briefing"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />

              {/* Mockup presentation overlay indicators */}
              <div className="absolute bottom-4 left-4 z-10 bg-legal-black/75 border border-white/5 p-3 rounded pointer-events-none hidden sm:flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-legal-gold animate-pulse" />
                <span className="text-[10px] font-sans tracking-widest text-white/80 uppercase font-semibold">
                  Advocacy & Court Craft • Hon'ble Justice N. Anand Venkatesh
                </span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
