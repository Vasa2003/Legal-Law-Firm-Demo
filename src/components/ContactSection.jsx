import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, ArrowRight, ShieldCheck, ExternalLink } from 'lucide-react';

const branchDetails = {
  chennai: {
    name: 'Chennai Chambers (Head Office)',
    address: 'Dakshin Law Chambers, 3rd Floor, Elite Court Chambers, NSC Bose Road, George Town, Chennai - 600001',
    hotline: '+91 44 2534 1234',
    email: 'chennai@dakshinlaw.com',
    hours: 'Monday - Saturday: 09:00 AM - 08:00 PM',
    mapLink: 'https://maps.google.com',
    coords: 'Near High Court Metro & Madras High Court Appellate building',
  },
  madurai: {
    name: 'Madurai Appellate chambers',
    address: 'Chamber No. 18, Advocate Association Building, Madras High Court Madurai Bench Complex, Madurai - 625023',
    hotline: '+91 452 245 6789',
    email: 'madurai@dakshinlaw.com',
    hours: 'Monday - Friday: 09:30 AM - 05:30 PM',
    mapLink: 'https://maps.google.com',
    coords: 'Inside Madras HC Madurai Bench Judicial Chambers Complex',
  },
  coimbatore: {
    name: 'Coimbatore Corporate desk',
    address: 'Western Regional Block, Chamber 4A, Trade Towers, Avinashi Road, Coimbatore - 641018',
    hotline: '+91 422 224 9876',
    email: 'coimbatore@dakshinlaw.com',
    hours: 'Monday - Saturday: 09:30 AM - 07:00 PM',
    mapLink: 'https://maps.google.com',
    coords: 'Near Coimbatore District Courts Complex, Avinashi Road',
  },
};

export default function ContactSection() {
  const [activeBranch, setActiveBranch] = useState('chennai');

  const active = branchDetails[activeBranch];

  return (
    <section id="contact" className="relative w-full bg-[#070708] py-24 md:py-32 border-b border-legal-gold/10 overflow-hidden">
      
      {/* Ambient background glow */}
      <div className="absolute top-1/3 left-0 w-[400px] h-[400px] bg-legal-gold/2 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-24">
          <p className="text-xs uppercase tracking-[0.3em] text-legal-gold font-bold mb-4 font-sans heading-gold-underline">
            CHAMBERS ADDRESS REGISTRY
          </p>
          <h2 className="text-3xl md:text-5xl font-serif text-white font-medium">
            Contact Our Branch Offices
          </h2>
          <p className="text-xs md:text-sm text-white/50 font-sans tracking-wide mt-4">
            Connect with our registrars instantly. Select your regional jurisdiction below to access direct hotlines and maps.
          </p>
        </div>

        {/* Branch selectors buttons grid */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {Object.keys(branchDetails).map((key) => (
            <button
              key={key}
              onClick={() => setActiveBranch(key)}
              className={`px-6 py-3 rounded border font-sans text-xs uppercase tracking-widest font-bold transition-all duration-350 focus:outline-none ${
                activeBranch === key
                  ? 'bg-gold-gradient text-legal-black border-legal-gold shadow-luxury-gold'
                  : 'bg-legal-charcoal/30 text-white/70 border-white/5 hover:border-legal-gold/30 hover:text-white'
              }`}
            >
              {key === 'chennai' && 'Chennai (Head Office)'}
              {key === 'madurai' && 'Madurai Bench'}
              {key === 'coimbatore' && 'Coimbatore Desk'}
            </button>
          ))}
        </div>

        {/* Main Content Split: Contact cards vs Interactive Vector Locator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Dynamic Address detail card */}
          <motion.div
            key={activeBranch}
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-6 flex flex-col justify-between"
          >
            <div className="glass-panel p-8 md:p-10 rounded border border-legal-gold/25 shadow-luxury-dark flex flex-col gap-6">
              
              {/* Header */}
              <div>
                <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-legal-gold font-bold mb-1 block">
                  Active Regional Jurisdiction
                </span>
                <h3 className="font-serif text-xl md:text-2xl text-white font-semibold">
                  {active.name}
                </h3>
              </div>

              {/* Detail Blocks */}
              <div className="flex flex-col gap-5 pt-6 border-t border-white/5">
                
                {/* Physical address */}
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded bg-legal-gold/5 flex items-center justify-center flex-shrink-0 border border-legal-gold/10">
                    <MapPin className="w-4 h-4 text-legal-gold" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] uppercase tracking-widest text-white/40 font-bold font-sans">Office Address</span>
                    <span className="text-xs md:text-sm text-white/80 leading-relaxed font-sans mt-1">{active.address}</span>
                    <span className="text-[10px] text-legal-gold/75 font-sans mt-1.5">{active.coords}</span>
                  </div>
                </div>

                {/* Direct Hotlines */}
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded bg-legal-gold/5 flex items-center justify-center flex-shrink-0 border border-legal-gold/10">
                    <Phone className="w-4 h-4 text-legal-gold" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] uppercase tracking-widest text-white/40 font-bold font-sans">Registrar Hotline</span>
                    <a
                      href={`tel:${active.hotline.replace(/\s/g, '')}`}
                      className="text-xs md:text-sm text-white hover:text-legal-gold leading-relaxed font-sans font-semibold mt-1 transition-colors"
                    >
                      {active.hotline}
                    </a>
                  </div>
                </div>

                {/* Email registry */}
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded bg-legal-gold/5 flex items-center justify-center flex-shrink-0 border border-legal-gold/10">
                    <Mail className="w-4 h-4 text-legal-gold" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] uppercase tracking-widest text-white/40 font-bold font-sans">Secure Email Registry</span>
                    <a
                      href={`mailto:${active.email}`}
                      className="text-xs md:text-sm text-white hover:text-legal-gold leading-relaxed font-sans mt-1 transition-colors"
                    >
                      {active.email}
                    </a>
                  </div>
                </div>

                {/* Working hours */}
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded bg-legal-gold/5 flex items-center justify-center flex-shrink-0 border border-legal-gold/10">
                    <Clock className="w-4 h-4 text-legal-gold" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] uppercase tracking-widest text-white/40 font-bold font-sans">Chambers Hours</span>
                    <span className="text-xs md:text-sm text-white/70 leading-relaxed font-sans mt-1">{active.hours}</span>
                  </div>
                </div>

              </div>

              {/* Action Buttons */}
              <div className="pt-6 border-t border-white/5 flex flex-col sm:flex-row gap-4 mt-2">
                <a
                  href={`tel:${active.hotline.replace(/\s/g, '')}`}
                  className="flex-1 text-center py-3.5 rounded bg-gold-gradient text-legal-black font-sans text-xs uppercase tracking-widest font-bold transition-all duration-300"
                >
                  Call Branch Registrar
                </a>
                <a
                  href={active.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center py-3.5 rounded border border-white/10 text-white hover:text-legal-gold hover:border-legal-gold/30 font-sans text-xs uppercase tracking-widest font-semibold flex items-center justify-center gap-1.5 transition-all duration-300"
                >
                  <ExternalLink className="w-3.5 h-3.5" /> Navigate Map
                </a>
              </div>

            </div>
          </motion.div>

          {/* Right Column: Premium SVG Tamil Nadu Interactive Branch Locator */}
          <div className="lg:col-span-6 flex items-center justify-center py-2 h-full">
            <div className="glass-panel p-8 rounded border border-white/5 w-full flex flex-col items-center justify-center shadow-luxury-glow relative overflow-hidden min-h-[460px]">
              
              {/* Background ambient gold beam */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-legal-gold/5 rounded-full blur-3xl pointer-events-none" />

              {/* Vector representation: Beautiful schematic map container */}
              <div className="relative w-72 h-80 select-none">
                
                {/* Tamil Nadu outline mock SVG - highly premium minimalist geometry */}
                <svg className="w-full h-full text-white/5 fill-current" viewBox="0 0 100 120">
                  <path
                    d="M 50,5 C 65,10 70,30 85,45 C 92,52 98,62 88,72 C 82,78 72,88 68,98 C 65,105 60,118 45,115 C 38,113 32,95 25,92 C 18,90 10,82 8,72 C 6,65 18,52 20,42 C 22,35 15,25 22,15 C 28,8 40,3 50,5 Z"
                    className="stroke-white/10 stroke-[0.8] hover:stroke-legal-gold/25 transition-colors duration-500 fill-[#0A0A0A]"
                  />
                  {/* Decorative geographic grid lines */}
                  <line x1="10" y1="30" x2="90" y2="30" stroke="rgba(255,255,255,0.02)" strokeDasharray="2,2" />
                  <line x1="10" y1="60" x2="90" y2="60" stroke="rgba(255,255,255,0.02)" strokeDasharray="2,2" />
                  <line x1="10" y1="90" x2="90" y2="90" stroke="rgba(255,255,255,0.02)" strokeDasharray="2,2" />
                  <line x1="30" y1="10" x2="30" y2="110" stroke="rgba(255,255,255,0.02)" strokeDasharray="2,2" />
                  <line x1="60" y1="10" x2="60" y2="110" stroke="rgba(255,255,255,0.02)" strokeDasharray="2,2" />
                </svg>

                {/* Chennai Branch Pin (Top Right) */}
                <div
                  onClick={() => setActiveBranch('chennai')}
                  className="absolute top-[28%] right-[22%] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center cursor-pointer group"
                >
                  <span className={`absolute w-8 h-8 rounded-full transition-all duration-300 ${activeBranch === 'chennai' ? 'bg-legal-gold/25 scale-125' : 'bg-white/5 scale-75 group-hover:scale-100 group-hover:bg-legal-gold/15 animate-ping'}`} />
                  <div className={`w-3.5 h-3.5 rounded-full border-2 transition-all duration-300 ${activeBranch === 'chennai' ? 'bg-legal-gold border-white scale-125' : 'bg-[#0B0B0C] border-white/40 group-hover:border-legal-gold group-hover:scale-110'}`} />
                  {/* Pop label */}
                  <span className={`absolute left-6 font-sans text-[9px] uppercase tracking-widest font-bold px-2 py-1 rounded border pointer-events-none whitespace-nowrap shadow-luxury-glow transition-all duration-300 ${activeBranch === 'chennai' ? 'bg-legal-gold text-legal-black border-legal-gold opacity-100 translate-x-0' : 'bg-legal-charcoal text-white/50 border-white/5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0'}`}>
                    Chennai (H.O.)
                  </span>
                </div>

                {/* Madurai Branch Pin (South Center) */}
                <div
                  onClick={() => setActiveBranch('madurai')}
                  className="absolute bottom-[28%] left-[45%] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center cursor-pointer group"
                >
                  <span className={`absolute w-8 h-8 rounded-full transition-all duration-300 ${activeBranch === 'madurai' ? 'bg-legal-gold/25 scale-125' : 'bg-white/5 scale-75 group-hover:scale-100 group-hover:bg-legal-gold/15 animate-ping'}`} />
                  <div className={`w-3.5 h-3.5 rounded-full border-2 transition-all duration-300 ${activeBranch === 'madurai' ? 'bg-legal-gold border-white scale-125' : 'bg-[#0B0B0C] border-white/40 group-hover:border-legal-gold group-hover:scale-110'}`} />
                  {/* Pop label */}
                  <span className={`absolute left-6 font-sans text-[9px] uppercase tracking-widest font-bold px-2 py-1 rounded border pointer-events-none whitespace-nowrap shadow-luxury-glow transition-all duration-300 ${activeBranch === 'madurai' ? 'bg-legal-gold text-legal-black border-legal-gold opacity-100 translate-x-0' : 'bg-legal-charcoal text-white/50 border-white/5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0'}`}>
                    Madurai Bench
                  </span>
                </div>

                {/* Coimbatore Branch Pin (West Central) */}
                <div
                  onClick={() => setActiveBranch('coimbatore')}
                  className="absolute top-[52%] left-[24%] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center cursor-pointer group"
                >
                  <span className={`absolute w-8 h-8 rounded-full transition-all duration-300 ${activeBranch === 'coimbatore' ? 'bg-legal-gold/25 scale-125' : 'bg-white/5 scale-75 group-hover:scale-100 group-hover:bg-legal-gold/15 animate-ping'}`} />
                  <div className={`w-3.5 h-3.5 rounded-full border-2 transition-all duration-300 ${activeBranch === 'coimbatore' ? 'bg-legal-gold border-white scale-125' : 'bg-[#0B0B0C] border-white/40 group-hover:border-legal-gold group-hover:scale-110'}`} />
                  {/* Pop label */}
                  <span className={`absolute left-6 font-sans text-[9px] uppercase tracking-widest font-bold px-2 py-1 rounded border pointer-events-none whitespace-nowrap shadow-luxury-glow transition-all duration-300 ${activeBranch === 'coimbatore' ? 'bg-legal-gold text-legal-black border-legal-gold opacity-100 translate-x-0' : 'bg-legal-charcoal text-white/50 border-white/5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0'}`}>
                    Coimbatore Desk
                  </span>
                </div>

              </div>

              {/* Geographic Legend */}
              <div className="mt-8 text-center bg-legal-black/50 border border-white/5 rounded px-4 py-2 pointer-events-none">
                <span className="text-[9px] font-sans tracking-[0.2em] text-white/45 uppercase font-medium">
                  Tamil Nadu Chambers Locator • Click pin to swap addresses
                </span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
