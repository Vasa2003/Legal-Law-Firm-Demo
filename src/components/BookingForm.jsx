import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, User, Phone, Mail, MessageSquare, Briefcase, Clock, ShieldCheck, CheckCircle2, Loader2, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

const practiceAreas = [
  { value: 'criminal', label: 'Criminal Defense & Bail appeals' },
  { value: 'property', label: 'Property Title & RERA Litigation' },
  { value: 'family', label: 'Family Arbitration & Mutual Separations' },
  { value: 'cyber', label: 'Cyber Crime & Information Technology Disputes' },
  { value: 'corporate', label: 'Corporate Disputes & NCLT Insolvency' },
  { value: 'civil', label: 'Civil Suits & Constitutional Writs' },
  { value: 'taxation', label: 'Direct & Indirect GST Taxation Appeals' },
  { value: 'banking', label: 'SARFAESI Recovery & Bank Disputes' },
];

export default function BookingForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    practice: '',
    time: '',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);
  const [caseId, setCaseId] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const triggerGoldConfetti = () => {
    const duration = 2.5 * 1000;
    const end = Date.now() + duration;

    // Golden luxury theme confetti spray
    const colors = ['#C5A880', '#D4AF37', '#9E8056', '#FFFFFF'];

    (function frame() {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors,
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors,
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.email || !formData.practice || !formData.time) {
      alert('Please complete all primary fields to schedule a consultation.');
      return;
    }

    setLoading(true);
    setLoadingStep(0);

    // Simulate luxury verification steps
    setTimeout(() => {
      setLoadingStep(1); // "Verifying advocate calendar..."
    }, 800);

    setTimeout(() => {
      setLoadingStep(2); // "Generating secure Consultation ID..."
    }, 1600);

    setTimeout(() => {
      setLoading(false);
      
      // Generate realistic Madras Chambers Case ID
      const generatedId = `DKN-${Math.floor(100000 + Math.random() * 900000)}`;
      setCaseId(generatedId);
      
      setShowSuccess(true);
      triggerGoldConfetti();
    }, 2500);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      practice: '',
      time: '',
      message: '',
    });
    setShowSuccess(false);
  };

  return (
    <section id="booking" className="relative w-full bg-[#0B0B0C] py-24 md:py-32 border-b border-legal-gold/10 overflow-hidden">
      
      {/* Background glowing light sphere */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-legal-gold/3 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 md:px-12 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-stretch">
          
          {/* Left Column: Directives & Client Guarantee */}
          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-legal-gold font-bold mb-4 font-sans heading-gold-underline-left">
                STRATEGY BOOKING
              </p>
              <h2 className="text-3xl md:text-5xl font-serif text-white font-medium mb-6 leading-tight">
                Schedule a private consultation.
              </h2>
              <p className="text-xs md:text-sm text-white/50 font-sans tracking-wide leading-relaxed mb-8">
                Consult with our senior advocate panel regarding your disputes. All communications are protected under attorney-client privilege (Indian Evidence Act, Section 126).
              </p>
            </div>

            {/* Direct contact guarantees */}
            <div className="flex flex-col gap-6 bg-legal-charcoal/30 border border-white/5 p-6 rounded shadow-luxury-glow">
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded bg-legal-gold/10 flex items-center justify-center flex-shrink-0">
                  <ShieldCheck className="w-4.5 h-4.5 text-legal-gold" />
                </div>
                <div>
                  <h4 className="font-serif text-sm text-white font-semibold mb-1">Absolute Confidentiality</h4>
                  <p className="text-[11px] text-white/50 leading-relaxed font-sans">Strictly private sessions under high-grade security protocols.</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded bg-legal-gold/10 flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-4.5 h-4.5 text-legal-gold" />
                </div>
                <div>
                  <h4 className="font-serif text-sm text-white font-semibold mb-1">Expert Briefing Receipt</h4>
                  <p className="text-[11px] text-white/50 leading-relaxed font-sans">Receive a secure case identification number instantly upon registration.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Premium Form Element */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-8 md:p-10 rounded border border-legal-gold/20 shadow-luxury-dark relative h-full">
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  
                  {/* Full Name */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="text-[10px] uppercase tracking-widest text-white/60 font-semibold font-sans flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-legal-gold/70" /> Client Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      placeholder="e.g. Ramesh Swamy"
                      value={formData.name}
                      onChange={handleChange}
                      className="bg-legal-black border border-white/10 rounded px-4 py-3 text-xs text-white placeholder-white/20 focus:outline-none focus:border-legal-gold/60 transition-colors font-sans"
                    />
                  </div>

                  {/* Phone number */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="phone" className="text-[10px] uppercase tracking-widest text-white/60 font-semibold font-sans flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-legal-gold/70" /> Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      placeholder="e.g. +91 98765 43210"
                      value={formData.phone}
                      onChange={handleChange}
                      className="bg-legal-black border border-white/10 rounded px-4 py-3 text-xs text-white placeholder-white/20 focus:outline-none focus:border-legal-gold/60 transition-colors font-sans"
                    />
                  </div>

                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  
                  {/* Email address */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="text-[10px] uppercase tracking-widest text-white/60 font-semibold font-sans flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-legal-gold/70" /> Secure Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      placeholder="e.g. ramesh@company.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="bg-legal-black border border-white/10 rounded px-4 py-3 text-xs text-white placeholder-white/20 focus:outline-none focus:border-legal-gold/60 transition-colors font-sans"
                    />
                  </div>

                  {/* Preferred Time slots */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="time" className="text-[10px] uppercase tracking-widest text-white/60 font-semibold font-sans flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-legal-gold/70" /> Preferred Consultation Time *
                    </label>
                    <select
                      id="time"
                      name="time"
                      required
                      value={formData.time}
                      onChange={handleChange}
                      className="bg-legal-black border border-white/10 rounded px-4 py-3 text-xs text-white focus:outline-none focus:border-legal-gold/60 transition-colors font-sans appearance-none cursor-pointer"
                    >
                      <option value="" disabled className="text-white/20">Select time window</option>
                      <option value="morning">Morning (10:00 AM - 01:00 PM)</option>
                      <option value="afternoon">Afternoon (02:30 PM - 05:00 PM)</option>
                      <option value="evening">Late Evening (05:30 PM - 07:30 PM)</option>
                    </select>
                  </div>

                </div>

                {/* Practice Area Dropdown */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="practice" className="text-[10px] uppercase tracking-widest text-white/60 font-semibold font-sans flex items-center gap-1.5">
                    <Briefcase className="w-3.5 h-3.5 text-legal-gold/70" /> Practice Chambers Division *
                  </label>
                  <select
                    id="practice"
                    name="practice"
                    required
                    value={formData.practice}
                    onChange={handleChange}
                    className="bg-legal-black border border-white/10 rounded px-4 py-3 text-xs text-white focus:outline-none focus:border-legal-gold/60 transition-colors font-sans appearance-none cursor-pointer"
                  >
                    <option value="" disabled className="text-white/20">Select legal domain</option>
                    {practiceAreas.map((pa) => (
                      <option key={pa.value} value={pa.value}>{pa.label}</option>
                    ))}
                  </select>
                </div>

                {/* Case summary / Brief */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="text-[10px] uppercase tracking-widest text-white/60 font-semibold font-sans flex items-center gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5 text-legal-gold/70" /> Confidential Dispute Summary
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    placeholder="Provide a brief context of the land deed, corporate dispute, or high court appeal (Optional)..."
                    value={formData.message}
                    onChange={handleChange}
                    className="bg-legal-black border border-white/10 rounded px-4 py-3 text-xs text-white placeholder-white/20 focus:outline-none focus:border-legal-gold/60 transition-colors font-sans resize-none"
                  />
                </div>

                {/* Submit Action Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 rounded bg-gold-gradient text-legal-black font-sans text-xs uppercase tracking-widest font-bold transition-all duration-300 hover:scale-[1.01] shadow-luxury-gold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-legal-black" />
                      <span>
                        {loadingStep === 0 && 'Securing consultation slot...'}
                        {loadingStep === 1 && 'Verifying advocate calendars...'}
                        {loadingStep === 2 && 'Registering Chambers Case ID...'}
                      </span>
                    </>
                  ) : (
                    <>
                      <Calendar className="w-4 h-4 text-legal-black" />
                      <span>Request Chambers Consultation</span>
                    </>
                  )}
                </button>

              </form>

            </div>
          </div>

        </div>
      </div>

      {/* Booking Success Dialog Overlay */}
      <AnimatePresence>
        {showSuccess && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.85 }}
              exit={{ opacity: 0 }}
              onClick={resetForm}
              className="absolute inset-0 bg-[#070708]/90 backdrop-blur-sm cursor-pointer"
            />

            {/* Modal Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-md bg-legal-charcoal border border-legal-gold/30 rounded p-8 text-center shadow-luxury-dark z-10"
            >
              <div className="w-16 h-16 rounded-full bg-legal-gold/10 border border-legal-gold flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-8 h-8 text-legal-gold animate-pulse" />
              </div>

              <span className="text-[10px] font-sans uppercase tracking-[0.3em] text-legal-gold font-bold mb-1 block">
                Appointment Registered
              </span>
              
              <h3 className="font-serif text-2xl text-white font-medium mb-3">
                Consultation Confirmed
              </h3>
              
              <p className="text-xs text-white/60 font-sans leading-relaxed mb-6 px-2">
                Your dispute strategy briefing is registered at Dakshin Chambers. Our advocate registrar will contact you within 2 business hours via secure email/phone.
              </p>

              {/* Secure ID Container */}
              <div className="bg-legal-black border border-white/5 rounded p-4 mb-6">
                <span className="text-[8px] font-sans uppercase tracking-[0.2em] text-white/40 font-bold block mb-1">
                  SECURE CASE REFERENCE NUMBER
                </span>
                <span className="text-lg font-mono text-legal-gold font-bold select-all tracking-wider">
                  {caseId}
                </span>
              </div>

              {/* Primary receipt details */}
              <div className="text-left text-[10px] font-sans text-white/50 border-t border-white/5 pt-4 mb-6 flex flex-col gap-2">
                <div className="flex justify-between"><span>Scheduled For:</span> <span className="font-bold text-white/80">{formData.name}</span></div>
                <div className="flex justify-between"><span>Division Desk:</span> <span className="font-bold text-white/80 capitalize">{formData.practice} Division</span></div>
                <div className="flex justify-between"><span>Time Preferred:</span> <span className="font-bold text-white/80 capitalize">{formData.time} Window</span></div>
              </div>

              {/* Reset trigger button */}
              <button
                onClick={resetForm}
                className="w-full py-3 rounded bg-legal-black border border-legal-gold/25 hover:border-legal-gold text-legal-gold hover:text-white font-sans text-xs uppercase tracking-widest font-bold transition-all duration-300 cursor-pointer"
              >
                Close Receipt
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
