import React from 'react';
import { MessageSquare, Phone, Calendar, MessageCircle } from 'lucide-react';

export default function WhatsAppCTA() {
  const handleScrollToBooking = (e) => {
    e.preventDefault();
    const element = document.getElementById('booking');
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
    <>
      {/* Floating WhatsApp Action Button (Desktop & Tablet) */}
      <a
        href="https://wa.me/919876543210?text=Hello%20Dakshin%20Law%20Chambers,%20I%20would%20like%20to%20schedule%20a%20legal%20consultation."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-[90] w-14 h-14 bg-[#25D366] hover:bg-[#20ba56] text-white rounded-full flex items-center justify-center shadow-luxury-dark hover:scale-110 transition-all duration-300 group focus:outline-none hidden md:flex"
        aria-label="Contact via WhatsApp"
      >
        {/* Pulsing Outer Rings */}
        <span className="absolute inset-0 rounded-full bg-[#25D366]/30 animate-ping group-hover:animate-none" />
        <MessageCircle className="w-7 h-7 fill-white text-[#25D366] group-hover:scale-105 transition-transform" />
        
        {/* Elegant Tooltip */}
        <span className="absolute right-16 top-1/2 -translate-y-1/2 bg-legal-card border border-legal-gold/20 text-white text-[10px] uppercase tracking-widest font-semibold px-3 py-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap shadow-luxury-glow">
          Chat With Counsel
        </span>
      </a>

      {/* Premium Sticky Bottom CTA Bar (Mobile Only) */}
      <div className="fixed bottom-0 inset-x-0 z-[98] md:hidden bg-legal-charcoal/90 backdrop-blur-md border-t border-legal-gold/15 flex items-center justify-around py-3 px-4 shadow-luxury-dark">
        {/* WhatsApp Mobile Button */}
        <a
          href="https://wa.me/919876543210?text=Hello%20Dakshin%20Law%20Chambers,%20I%20would%20like%20to%20schedule%20a%20legal%20consultation."
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-1 text-white/70 hover:text-[#25D366] active:text-[#25D366] transition-colors focus:outline-none"
        >
          <div className="w-10 h-10 rounded-full bg-[#25D366]/10 flex items-center justify-center">
            <MessageCircle className="w-5 h-5 text-[#25D366]" />
          </div>
          <span className="text-[10px] tracking-wider font-semibold uppercase">WhatsApp</span>
        </a>

        {/* Primary Call Now Action */}
        <a
          href="tel:+914425341234"
          className="flex flex-col items-center gap-1 text-white/70 hover:text-legal-gold active:text-legal-gold transition-colors focus:outline-none"
        >
          <div className="w-12 h-12 rounded-full bg-legal-gold/15 flex items-center justify-center -mt-5 border border-legal-gold/30 shadow-luxury-glow">
            <Phone className="w-5 h-5 text-legal-gold" />
          </div>
          <span className="text-[10px] tracking-wider font-semibold uppercase text-legal-gold">Call Now</span>
        </a>

        {/* Booking Trigger Mobile Button */}
        <a
          href="#booking"
          onClick={handleScrollToBooking}
          className="flex flex-col items-center gap-1 text-white/70 hover:text-legal-gold active:text-legal-gold transition-colors focus:outline-none"
        >
          <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
            <Calendar className="w-5 h-5 text-white/80" />
          </div>
          <span className="text-[10px] tracking-wider font-semibold uppercase">Book Free</span>
        </a>
      </div>
    </>
  );
}
