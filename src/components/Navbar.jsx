import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, Scale } from 'lucide-react';

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'practice', label: 'Practice Areas' },
  { id: 'advocates', label: 'Advocates' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'articles', label: 'Articles' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Monitor scroll height to trigger glassmorphic blur background
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Monitor viewport to track active section
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-50% 0px -50% 0px', // Trigger when section occupies center 50%
      threshold: 0,
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    
    navItems.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) observer.observe(element);
    });

    return () => {
      navItems.forEach((item) => {
        const element = document.getElementById(item.id);
        if (element) observer.unobserve(element);
      });
    };
  }, []);

  // Handle smooth scroll clicks
  const handleNavClick = (e, id) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of the navbar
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
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${
          isScrolled
            ? 'py-4 bg-[#070708]/85 backdrop-blur-md border-b border-legal-gold/15 shadow-luxury-dark'
            : 'py-6 bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          
          {/* Elegant Crest Brand Title */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, 'home')}
            className="flex items-center gap-3 group focus:outline-none"
          >
            <div className="w-10 h-10 rounded-full border border-legal-gold/40 flex items-center justify-center transition-all duration-500 group-hover:border-legal-gold bg-legal-charcoal shadow-luxury-glow">
              <Scale className="w-5 h-5 text-legal-gold group-hover:scale-110 transition-transform duration-300" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg tracking-wider text-white font-medium group-hover:text-legal-gold transition-colors duration-300">
                DAKSHIN CHAMBERS
              </span>
              <span className="text-[9px] font-sans uppercase tracking-[0.25em] text-legal-gold font-semibold">
                Advocates & Counsel
              </span>
            </div>
          </a>

          {/* Desktop Nav Items */}
          <div className="hidden lg:flex items-center gap-7">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`relative font-sans text-xs uppercase tracking-widest font-semibold transition-all duration-300 hover:text-legal-gold focus:outline-none ${
                  activeSection === item.id ? 'text-legal-gold font-bold' : 'text-white/70'
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute -bottom-1.5 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-legal-gold to-transparent"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </div>

          {/* Consultation Button */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="#booking"
              onClick={(e) => handleNavClick(e, 'booking')}
              className="px-5 py-2.5 rounded border border-legal-gold/50 text-legal-gold hover:text-legal-black bg-transparent hover:bg-gold-gradient font-sans text-xs uppercase tracking-widest font-bold transition-all duration-500 focus:outline-none shadow-luxury-glow bg-size-200"
              style={{ backgroundSize: '200% auto' }}
            >
              Book Consult
            </a>
          </div>

          {/* Mobile hamburger button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-white hover:text-legal-gold p-1 focus:outline-none"
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

        </div>
      </motion.nav>

      {/* Mobile Nav Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 top-0 pt-24 pb-8 bg-[#070708]/98 border-b border-legal-gold/20 z-[99] lg:hidden backdrop-blur-xl shadow-luxury-dark px-8 flex flex-col gap-6"
          >
            <div className="flex flex-col gap-4">
              {navItems.map((item, index) => (
                <motion.a
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`font-sans text-sm uppercase tracking-widest font-semibold py-1 border-b border-white/5 ${
                    activeSection === item.id ? 'text-legal-gold' : 'text-white/80'
                  }`}
                >
                  {item.label}
                </motion.a>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col gap-3 mt-4"
            >
              <a
                href="#booking"
                onClick={(e) => handleNavClick(e, 'booking')}
                className="w-full text-center py-3 rounded bg-gold-gradient text-legal-black font-sans text-xs uppercase tracking-widest font-bold transition-all duration-300"
              >
                Book Free Consultation
              </a>
              <a
                href="tel:+914425341234"
                className="w-full text-center py-3 rounded border border-white/20 text-white font-sans text-xs uppercase tracking-widest font-medium flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-legal-gold" /> Call Chambers
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
