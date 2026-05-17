import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, Award, Globe, Scale, BookOpen, X } from 'lucide-react';

const advocates = [
  {
    id: 'rajasekharan',
    name: 'Adv. Rajasekharan Pillai',
    title: 'Senior Advocate & Founder',
    experience: '32 Years Experience',
    expert: 'Constitutional, Supreme Court Litigations, Land Title Appeals',
    languages: ['Tamil', 'English', 'Malayalam'],
    image: '/images/senior_advocate.png',
    email: 'r.pillai@dakshinlaw.com',
    phone: '+91 94440 12345',
    education: 'LL.M., Constitutional Law, Madras Law College',
    registrations: 'Bar Council of Tamil Nadu (Reg No. MAH/901/1994)',
    bio: 'Adv. Rajasekharan Pillai is a highly distinguished trials counsel and veteran of the Madras High Court. Over three decades, he has argued landmark land acquisition and constitutional bench cases, representing municipal bodies, real estate developer syndicates, and high-net-worth families. He acts as an arbitrator in complex corporate joint venture separations.',
    milestones: [
      'Successfully argued landmark writ petition on agricultural land classification limits (High Court, 2012).',
      'Appointed special legal advisor to public infrastructure developments in southern Tamil Nadu.',
      'Keynote legal panelist at South India Bar Council seminars.',
    ],
  },
  {
    id: 'meera',
    name: 'Adv. Meera Krishnan',
    title: 'Managing Partner - Family Law',
    experience: '16 Years Experience',
    expert: 'Family Disputes, RERA Adjudications, Corporate Separation',
    languages: ['Tamil', 'English', 'Hindi'],
    image: '/images/partner_counsel.png',
    email: 'meera.k@dakshinlaw.com',
    phone: '+91 98840 56789',
    education: 'LL.B., Hons, National Law School of India University (NLSIU), Bangalore',
    registrations: 'Bar Council of Tamil Nadu (Reg No. MAH/1412/2010)',
    bio: 'Adv. Meera Krishnan spearheads the domestic governance and real estate disputes practice at Dakshin Chambers. Known for her sophisticated trial strategies and exceptional arbitration records, Meera handles complex mutual splits, domestic settlements, custody battles, and commercial real estate titles verification under RERA rules.',
    milestones: [
      'Negotiated high-value corporate-family assets division of Rs. 450 Crores without trial delay (2021).',
      'Secured RERA compensation for 150+ home-buyers in a single class-action suit (TNRERA, 2019).',
      'Authored publication on "IT Assets and Digital Evidence in Marital Separations" (Legal India, 2023).',
    ],
  },
  {
    id: 'karthik',
    name: 'Adv. Karthik Subramanian',
    title: 'Junior Partner - Corporate & Cyber',
    experience: '12 Years Experience',
    expert: 'NCLT Mergers, Cyber Forensics Litigation, GST Appeals',
    languages: ['Tamil', 'English'],
    image: '/images/associate_advocate.png',
    email: 'karthik.s@dakshinlaw.com',
    phone: '+91 97740 98765',
    education: 'B.A. LL.B. (Hons), Symbiosis Law School, Pune',
    registrations: 'Bar Council of Tamil Nadu (Reg No. MAH/2874/2014)',
    bio: 'Adv. Karthik Subramanian is a young and dynamic litigator managing corporate and digital portfolios. Certified in cyber-forensics, he specializes in IT Act disputes, high-value corporate insolvencies at NCLT, software piracy prosecutions, and central GST tax tribunals disputes.',
    milestones: [
      'Successfully defended a fintech startup against Rs. 40 Crore unauthorized data access allegation (High Court, 2022).',
      'Acted as lead defense counsel in 18+ corporate debt recoveries at DRT Chennai.',
      'Completed master certification in Digital Evidence Analysis (IIT Madras, 2020).',
    ],
  },
];

export default function TeamShowcase() {
  const [selectedAdvocate, setSelectedAdvocate] = useState(null);

  return (
    <section id="advocates" className="relative w-full bg-[#070708] py-24 md:py-32 border-b border-legal-gold/10">
      
      {/* Background decoration */}
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-legal-gold/2 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-24">
          <p className="text-xs uppercase tracking-[0.3em] text-legal-gold font-bold mb-4 font-sans heading-gold-underline">
            OUR ADVOCATES
          </p>
          <h2 className="text-3xl md:text-5xl font-serif text-white font-medium">
            Elite Legal Advisory
          </h2>
          <p className="text-xs md:text-sm text-white/50 font-sans tracking-wide mt-4">
            Meet the senior advocates and solicitors of Dakshin Chambers, dedicated to representing you with precision and authority.
          </p>
        </div>

        {/* Profiles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {advocates.map((lawyer, index) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              key={lawyer.id}
              className="glass-panel rounded overflow-hidden flex flex-col justify-between group shadow-luxury-glow hover:border-legal-gold/35 transition-all duration-500"
            >
              {/* Profile Image with Overlay Shimmer */}
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-legal-charcoal">
                <img
                  src={lawyer.image}
                  alt={lawyer.name}
                  className="w-full h-full object-cover grayscale-[20%] group-hover:scale-105 group-hover:grayscale-0 transition-all duration-700 select-none"
                />
                {/* Gold vignette border frame */}
                <div className="absolute inset-0 bg-gradient-to-t from-legal-charcoal via-transparent to-transparent opacity-90" />
                <div className="absolute inset-0 border border-legal-gold/15 group-hover:border-legal-gold/30 transition-colors pointer-events-none" />
                
                {/* Year Label Tag */}
                <span className="absolute top-4 right-4 bg-legal-black/80 backdrop-blur-sm border border-legal-gold/20 text-legal-gold text-[9px] uppercase tracking-widest font-semibold px-3 py-1 rounded">
                  {lawyer.experience}
                </span>
              </div>

              {/* Profile Bio Details */}
              <div className="p-6 md:p-8 flex flex-col justify-between flex-grow bg-legal-charcoal/45">
                <div>
                  <h3 className="font-serif text-xl text-white font-medium mb-1 tracking-wide group-hover:text-legal-gold transition-colors duration-300">
                    {lawyer.name}
                  </h3>
                  <span className="text-[10px] uppercase tracking-[0.25em] text-legal-gold font-bold block mb-4">
                    {lawyer.title}
                  </span>
                  <p className="text-xs text-white/50 font-sans leading-relaxed line-clamp-2">
                    {lawyer.expert}
                  </p>
                </div>

                {/* Interactive dossier trigger */}
                <button
                  onClick={() => setSelectedAdvocate(lawyer)}
                  className="mt-6 w-full text-center py-3 rounded border border-white/10 text-white/80 hover:text-legal-black hover:bg-gold-gradient font-sans text-[10px] uppercase tracking-widest font-bold transition-all duration-500 focus:outline-none"
                >
                  View Counselor Bio
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Advocate Dossier Modal Detail */}
      <AnimatePresence>
        {selectedAdvocate && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.85 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedAdvocate(null)}
              className="absolute inset-0 bg-[#070708]/90 backdrop-blur-sm cursor-pointer"
            />

            {/* Dossier Card Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-4xl bg-legal-charcoal border border-legal-gold/30 rounded p-8 md:p-12 shadow-luxury-dark z-10 max-h-[90vh] overflow-y-auto"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedAdvocate(null)}
                className="absolute top-6 right-6 text-white/50 hover:text-legal-gold focus:outline-none p-1 border border-white/5 rounded hover:bg-white/5 transition-colors"
                aria-label="Close dossier"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mt-4">
                
                {/* Left Portrait Column */}
                <div className="lg:col-span-4 flex flex-col items-center">
                  <div className="w-full aspect-[4/5] rounded overflow-hidden border border-legal-gold/25 shadow-luxury-glow mb-6">
                    <img
                      src={selectedAdvocate.image}
                      alt={selectedAdvocate.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  {/* Digital Quick Channels */}
                  <div className="w-full flex flex-col gap-2 bg-legal-black/40 border border-white/5 p-4 rounded">
                    <a
                      href={`mailto:${selectedAdvocate.email}`}
                      className="flex items-center gap-2.5 text-xs text-white/70 hover:text-legal-gold font-sans transition-colors"
                    >
                      <Mail className="w-4 h-4 text-legal-gold" />
                      <span>{selectedAdvocate.email}</span>
                    </a>
                    <a
                      href={`tel:${selectedAdvocate.phone.replace(/\s/g, '')}`}
                      className="flex items-center gap-2.5 text-xs text-white/70 hover:text-legal-gold font-sans transition-colors"
                    >
                      <Phone className="w-4 h-4 text-legal-gold" />
                      <span>{selectedAdvocate.phone}</span>
                    </a>
                  </div>
                </div>

                {/* Right Dossier Data Column */}
                <div className="lg:col-span-8 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-sans uppercase tracking-[0.3em] text-legal-gold font-bold mb-1 block">
                      Dakshin Chambers Senior Partner
                    </span>
                    <h3 className="font-serif text-2xl md:text-3xl text-white font-medium mb-3 tracking-wide">
                      {selectedAdvocate.name}
                    </h3>
                    
                    {/* Education and Registrations Tags */}
                    <div className="flex flex-col gap-2 mb-6 text-xs text-white/55 font-sans border-b border-white/5 pb-4">
                      <div className="flex items-center gap-2">
                        <Award className="w-4 h-4 text-legal-gold/60 flex-shrink-0" />
                        <span>{selectedAdvocate.education}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Scale className="w-4 h-4 text-legal-gold/60 flex-shrink-0" />
                        <span>{selectedAdvocate.registrations}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Globe className="w-4 h-4 text-legal-gold/60 flex-shrink-0" />
                        <span>Fluent in: {selectedAdvocate.languages.join(', ')}</span>
                      </div>
                    </div>

                    {/* Bio Paragraph */}
                    <div className="mb-6">
                      <h4 className="text-[10px] font-sans uppercase tracking-[0.25em] text-white/40 font-bold mb-2 flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5" /> Biographical Record
                      </h4>
                      <p className="text-xs md:text-sm text-white/85 font-light leading-relaxed font-sans">
                        {selectedAdvocate.bio}
                      </p>
                    </div>

                    {/* Notable milestones */}
                    <div>
                      <h4 className="text-[10px] font-sans uppercase tracking-[0.25em] text-white/40 font-bold mb-3">
                        Trial Milestones & Accomplishments
                      </h4>
                      <ul className="flex flex-col gap-2.5">
                        {selectedAdvocate.milestones.map((m, idx) => (
                          <li key={idx} className="flex gap-2.5 text-xs text-white/70 font-sans leading-relaxed">
                            <span className="w-1.5 h-1.5 rounded-full bg-legal-gold flex-shrink-0 mt-2" />
                            <span>{m}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                  </div>

                  {/* Booking CTA inside Bio */}
                  <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-[10px] text-white/40 font-sans tracking-wide max-w-sm text-center sm:text-left">
                      Consult directly with {selectedAdvocate.name.split(' ').pop()} for strategic advice.
                    </p>
                    <a
                      href="#booking"
                      onClick={() => setSelectedAdvocate(null)}
                      className="px-6 py-3 rounded bg-gold-gradient text-legal-black font-sans text-xs uppercase tracking-widest font-bold transition-all duration-300 w-full sm:w-auto text-center"
                    >
                      Request Appointment
                    </a>
                  </div>

                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
