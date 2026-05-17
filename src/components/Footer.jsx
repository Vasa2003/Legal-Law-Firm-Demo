import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Scale, Mail, ArrowRight, CheckCircle2, Heart } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setTimeout(() => {
      setEmail('');
    }, 2000);
  };

  const handleScrollToSection = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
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
    <footer className="relative w-full bg-[#070708] pt-20 pb-28 md:pb-12 border-t border-legal-gold/15 overflow-hidden">
      
      {/* Background soft glow spots */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-legal-gold/2 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Top Grid: Main links & Newsletter */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-white/5">
          
          {/* Column 1: Mini About */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <a
              href="#home"
              onClick={(e) => handleScrollToSection(e, 'home')}
              className="flex items-center gap-3 group focus:outline-none"
            >
              <div className="w-10 h-10 rounded-full border border-legal-gold/40 flex items-center justify-center bg-legal-charcoal shadow-luxury-glow">
                <Scale className="w-5 h-5 text-legal-gold" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-lg tracking-wider text-white font-medium">
                  DAKSHIN CHAMBERS
                </span>
                <span className="text-[9px] font-sans uppercase tracking-[0.25em] text-legal-gold font-semibold">
                  Advocates & Counsel
                </span>
              </div>
            </a>
            
            <p className="text-xs text-white/50 leading-relaxed font-sans max-w-sm">
              Dakshin Law Chambers is an elite advocacy chambers providing high-stakes litigation, corporate advisory, and trial advocacy across Chennai, Madurai appellate benches, and key corporate offices.
            </p>

            {/* Social channels using clean inline SVGs for 100% reliability */}
            <div className="flex items-center gap-3">
              {/* LinkedIn */}
              <a href="#" className="w-9 h-9 rounded-full border border-white/10 hover:border-legal-gold text-white/60 hover:text-legal-gold flex items-center justify-center bg-legal-charcoal/50 hover:scale-105 transition-all duration-300" aria-label="LinkedIn Profile">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
              {/* Twitter */}
              <a href="#" className="w-9 h-9 rounded-full border border-white/10 hover:border-legal-gold text-white/60 hover:text-legal-gold flex items-center justify-center bg-legal-charcoal/50 hover:scale-105 transition-all duration-300" aria-label="Twitter Profile">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>
              {/* Instagram */}
              <a href="#" className="w-9 h-9 rounded-full border border-white/10 hover:border-legal-gold text-white/60 hover:text-legal-gold flex items-center justify-center bg-legal-charcoal/50 hover:scale-105 transition-all duration-300" aria-label="Instagram Profile">
                <svg className="w-4 h-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <h4 className="text-[10px] font-sans uppercase tracking-[0.25em] text-white/40 font-bold">
              Chambers Directory
            </h4>
            <ul className="flex flex-col gap-3">
              {['home', 'about', 'practice', 'advocates', 'testimonials', 'faq'].map((sect) => (
                <li key={sect}>
                  <a
                    href={`#${sect}`}
                    onClick={(e) => handleScrollToSection(e, sect)}
                    className="text-xs text-white/60 hover:text-legal-gold capitalize font-sans transition-colors"
                  >
                    {sect === 'practice' ? 'Practice Areas' : sect}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Practice Divisions Quick links */}
          <div className="lg:col-span-3 flex flex-col gap-6">
            <h4 className="text-[10px] font-sans uppercase tracking-[0.25em] text-white/40 font-bold">
              Chambers divisions
            </h4>
            <ul className="flex flex-col gap-3 text-xs text-white/60 font-sans">
              <li><a href="#practice" onClick={(e) => handleScrollToSection(e, 'practice')} className="hover:text-legal-gold transition-colors">Criminal Trial Desk</a></li>
              <li><a href="#practice" onClick={(e) => handleScrollToSection(e, 'practice')} className="hover:text-legal-gold transition-colors">Property Disputes Panel</a></li>
              <li><a href="#practice" onClick={(e) => handleScrollToSection(e, 'practice')} className="hover:text-legal-gold transition-colors">Family Matrimonial Arbitration</a></li>
              <li><a href="#practice" onClick={(e) => handleScrollToSection(e, 'practice')} className="hover:text-legal-gold transition-colors">Corporate NCLT Litigation</a></li>
              <li><a href="#practice" onClick={(e) => handleScrollToSection(e, 'practice')} className="hover:text-legal-gold transition-colors">Direct & Indirect GST Appellate</a></li>
            </ul>
          </div>

          {/* Column 4: Premium Newsletter Briefing */}
          <div className="lg:col-span-3 flex flex-col gap-6">
            <h4 className="text-[10px] font-sans uppercase tracking-[0.25em] text-white/40 font-bold">
              Chambers Gazette
            </h4>
            <p className="text-xs text-white/50 leading-relaxed font-sans">
              Subscribe to receive private legal briefings on landmark High Court changes and regulatory audits.
            </p>

            <form onSubmit={handleSubscribe} className="relative w-full">
              <input
                type="email"
                required
                placeholder="Enter elite email registry"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-legal-black border border-white/10 rounded px-4 py-3 pr-12 text-xs text-white placeholder-white/20 focus:outline-none focus:border-legal-gold/60 transition-colors font-sans"
              />
              <button
                type="submit"
                className="absolute right-1 top-1 bottom-1 w-10 bg-legal-gold text-legal-black hover:bg-legal-gold-light rounded flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Subscribe"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <AnimatePresence>
              {subscribed && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 5 }}
                  className="flex items-center gap-1.5 text-xs text-legal-gold font-sans font-semibold mt-1"
                >
                  <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                  <span>Subscribed to Gazette Registry.</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

        {/* Middle Section: Mandatory BCI Disclaimer */}
        <div className="py-10 border-b border-white/5 text-[9px] sm:text-[10px] text-white/35 font-sans leading-relaxed text-center lg:text-left">
          <p className="font-bold text-white/50 uppercase tracking-[0.1em] mb-2">
            BAR COUNCIL OF INDIA RULES - STATUTORY DISCLAIMER & INTELLECTUAL RECORD
          </p>
          <p>
            Under the rules of the Bar Council of India (BCI), Dakshin Law Chambers or its Senior Advocates are strictly prohibited from advertising, soliciting, or promoting legal services in any manner. This digital portal represents a client showcase mockup. All materials, testimonials, case records, articles, and biographies displayed herein are simulated dummies created solely for presentation and educational reference. By visiting this portal, the user voluntarily seeks information, and acknowledges that there has been no advertisement, personal communication, solicitation, invitation, or inducement of any sort whatsoever from Dakshin Chambers or its members to solicit any work or litigation through this platform.
          </p>
        </div>

        {/* Bottom copyright details */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-sans text-white/40">
          <span>
            © {new Date().getFullYear()} Dakshin Law Chambers. All rights preserved under Indian Copyright laws.
          </span>
          <div className="flex items-center gap-1">
            <span>Formulated for Elite presentations by Antigravity AI</span>
            <Heart className="w-3.5 h-3.5 text-legal-gold fill-current" />
          </div>
        </div>

      </div>
    </footer>
  );
}
