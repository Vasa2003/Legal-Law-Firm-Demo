import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Home, Users, Laptop, Briefcase, FileSignature, Landmark, Receipt, X, ArrowRight, Check } from 'lucide-react';

const practices = [
  {
    id: 'criminal',
    icon: <Shield className="w-6 h-6 text-legal-gold" />,
    title: 'Criminal Defense',
    short: 'Trial advocacy, anticipatory bails, and High Court appeals.',
    long: 'Dakshin Law Chambers provides aggressive criminal defense trial counsel and appellate representation. We handle cases at the Court of Sessions and Madras High Court, including anticipatory bails, white-collar fraud, quashing of FIRs, and prevention of detention actions under local acts.',
    acts: ['Indian Penal Code (IPC)', 'Code of Criminal Procedure (CrPC)', 'Prevention of Money Laundering Act (PMLA)'],
    courts: ['Metropolitan Magistrate Courts', 'Sessions Courts', 'Madras High Court (Chennai & Madurai)'],
  },
  {
    id: 'property',
    icon: <Home className="w-6 h-6 text-legal-gold" />,
    title: 'Property & RERA',
    short: 'Title vetting, joint venture disputes, and RERA claims.',
    long: 'Our property division represents developers, HNWIs, and land owners. We handle high-stakes dispute resolution regarding joint venture partition suits, structural encumbrances, title validation audits, land acquisition compensation claims, and litigation at TN RERA Authority.',
    acts: ['Real Estate (Regulation and Development) Act', 'Transfer of Property Act', 'Registration Act, 1908'],
    courts: ['Civil District Courts', 'Real Estate Regulatory Authority (TNRERA)', 'Appellate Tribunal (TREAT)'],
  },
  {
    id: 'family',
    icon: <Users className="w-6 h-6 text-legal-gold" />,
    title: 'Family & Matrimonial',
    short: 'Mutual divorces, alimony, custody, and family trusts.',
    long: 'We offer sophisticated legal counsel for matrimonial and family governance. We emphasize strategic arbitration and trial support, including mutual consent divorce petitions, alimony settlements, child guardianship/custody disputes, and ancestral property partition deeds.',
    acts: ['Hindu Marriage Act', 'Special Marriage Act', 'Guardians and Wards Act'],
    courts: ['Family Courts, Chennai & Coimbatore', 'Madras High Court'],
  },
  {
    id: 'cyber',
    icon: <Laptop className="w-6 h-6 text-legal-gold" />,
    title: 'Cyber Crime & IT Law',
    short: 'Digital fraud, data breaches, and IT Act compliance.',
    long: 'Providing critical emergency representation for digital forensics and information technology disputes. We coordinate with cyber cells and adjudicating officers for phishing cases, corporate data breaches, intellectual property violations, and electronic evidence admissibility.',
    acts: ['Information Technology Act, 2000 (IT Act)', 'Digital Personal Data Protection Act (DPDP)'],
    courts: ['Cyber Appellate Authorities', 'Adjudicating Officer Chambers', 'High Court Appellate Division'],
  },
  {
    id: 'corporate',
    icon: <Briefcase className="w-6 h-6 text-legal-gold" />,
    title: 'Corporate Litigation',
    short: 'NCLT trials, shareholder disputes, and commercial suits.',
    long: 'Representing boards, shareholders, and creditors in complex commercial litigations. We specialize in corporate restructuring conflicts, oppression and mismanagement litigation at NCLT, insolvency/bankruptcy filings, and premium intellectual property suits.',
    acts: ['Companies Act, 2013', 'Insolvency and Bankruptcy Code (IBC)', 'Commercial Courts Act'],
    courts: ['National Company Law Tribunal (NCLT, Chennai)', 'NCLAT', 'Madras High Court Commercial Division'],
  },
  {
    id: 'civil',
    icon: <Landmark className="w-6 h-6 text-legal-gold" />,
    title: 'Civil & Writ Appeals',
    short: 'Writ petitions, civil suits, and injunction actions.',
    long: 'Meticulous handling of primary civil dispute litigations and high-stakes Constitutional writ petition actions. We represent clients in challenging executive arbitrariness, land disputes, government contract tenders, and key injunctive applications.',
    acts: ['Code of Civil Procedure (CPC)', 'Constitution of India (Article 226/32)', 'Specific Relief Act'],
    courts: ['City Civil Courts', 'Madras High Court Writ Chambers', 'Supreme Court of India'],
  },
  {
    id: 'taxation',
    icon: <Receipt className="w-6 h-6 text-legal-gold" />,
    title: 'Taxation & Customs',
    short: 'GST disputes, income tax appeals, and customs trials.',
    long: 'Counseling and strategic litigation support for indirect and direct taxation disputes. We file appeals against administrative tax orders, challenge arbitrary GST assessments, represent clients in customs seizures, and argue critical appellate benches.',
    acts: ['Central GST Act', 'Income Tax Act, 1961', 'Customs Act, 1962'],
    courts: ['GST Appellate Tribunals', 'Income Tax Appellate Tribunal (ITAT)', 'Madras High Court Tax Benches'],
  },
  {
    id: 'banking',
    icon: <FileSignature className="w-6 h-6 text-legal-gold" />,
    title: 'Banking & Debt Recovery',
    short: 'DRT trials, SARFAESI actions, and cheque bounce disputes.',
    long: 'Providing robust representation for financial institutions and corporate debtors in high-value asset recovery disputes. We represent clients in Securitisation Act (SARFAESI) proceedings, debt recovery trial cases, and Negotiable Instruments Act (Sec. 138).',
    acts: ['SARFAESI Act, 2002', 'Recovery of Debts Due to Banks Act', 'Negotiable Instruments Act (Sec 138)'],
    courts: ['Debt Recovery Tribunals (DRT, Chennai)', 'DRAT', 'Chief Metropolitan Magistrate Courts'],
  },
];

export default function PracticeAreas() {
  const [selectedPractice, setSelectedPractice] = useState(null);

  return (
    <section id="practice" className="relative w-full bg-[#0B0B0C] py-24 md:py-32 border-b border-legal-gold/10">
      
      {/* Background abstract element */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-legal-gold/2 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-24">
          <p className="text-xs uppercase tracking-[0.3em] text-legal-gold font-bold mb-4 font-sans heading-gold-underline">
            AREAS OF PRACTICE
          </p>
          <h2 className="text-3xl md:text-5xl font-serif text-white font-medium">
            Sophisticated legal solutions.
          </h2>
          <p className="text-xs md:text-sm text-white/50 font-sans tracking-wide mt-4">
            Our multi-disciplinary trial practice is organized into dedicated chambers, each led by expert practitioners in Indian Jurisprudence.
          </p>
        </div>

        {/* Practice Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {practices.map((item, index) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              onClick={() => setSelectedPractice(item)}
              key={item.id}
              className="glass-panel p-8 flex flex-col justify-between h-[280px] rounded cursor-pointer group hover:bg-[#16161A]/70 hover:border-legal-gold/30 shadow-luxury-glow transition-all duration-500"
            >
              <div>
                {/* Icon Container with Shimmer */}
                <div className="w-12 h-12 rounded bg-legal-gold/5 flex items-center justify-center border border-legal-gold/10 group-hover:bg-legal-gold/15 group-hover:border-legal-gold/30 transition-all duration-500 mb-6">
                  {item.icon}
                </div>
                
                {/* Title */}
                <h3 className="font-serif text-lg text-white font-semibold mb-3 group-hover:text-legal-gold transition-colors duration-300">
                  {item.title}
                </h3>
                
                {/* Short Description */}
                <p className="text-xs text-white/50 font-sans leading-relaxed group-hover:text-white/70 transition-colors duration-300">
                  {item.short}
                </p>
              </div>

              {/* Trigger Button Link */}
              <div className="flex items-center gap-2 text-legal-gold font-sans text-[10px] uppercase tracking-[0.2em] font-bold mt-4 opacity-75 group-hover:opacity-100 transition-opacity">
                Explore Scope <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform duration-300" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Interactive Detail Modal Window */}
      <AnimatePresence>
        {selectedPractice && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
            {/* Dark glass backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.85 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPractice(null)}
              className="absolute inset-0 bg-[#070708]/90 backdrop-blur-sm cursor-pointer"
            />
            
            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-2xl bg-legal-charcoal border border-legal-gold/30 rounded p-8 md:p-10 shadow-luxury-dark z-10 max-h-[85vh] overflow-y-auto"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedPractice(null)}
                className="absolute top-6 right-6 text-white/50 hover:text-legal-gold focus:outline-none p-1 border border-white/5 rounded hover:bg-white/5 transition-colors"
                aria-label="Close details"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Crest */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded bg-legal-gold/10 flex items-center justify-center border border-legal-gold/25">
                  {selectedPractice.icon}
                </div>
                <div>
                  <span className="text-[9px] font-sans uppercase tracking-[0.35em] text-legal-gold font-bold">Chambers Division</span>
                  <h3 className="font-serif text-xl md:text-2xl text-white font-semibold">{selectedPractice.title}</h3>
                </div>
              </div>

              {/* Scope Description */}
              <div className="mb-8">
                <h4 className="text-[10px] font-sans uppercase tracking-[0.25em] text-white/40 font-bold mb-2">Scope of Services</h4>
                <p className="text-xs md:text-sm text-white/80 font-light leading-relaxed font-sans">
                  {selectedPractice.long}
                </p>
              </div>

              {/* Statutory coverage and Courts layout */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-white/5">
                
                {/* Acts list */}
                <div>
                  <h4 className="text-[10px] font-sans uppercase tracking-[0.25em] text-legal-gold font-bold mb-3 flex items-center gap-1.5">
                    Covered Statutes
                  </h4>
                  <ul className="flex flex-col gap-2">
                    {selectedPractice.acts.map((act, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-white/70 font-sans font-light">
                        <Check className="w-3.5 h-3.5 text-legal-gold flex-shrink-0 mt-0.5" />
                        <span>{act}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Primary trial courts */}
                <div>
                  <h4 className="text-[10px] font-sans uppercase tracking-[0.25em] text-legal-gold font-bold mb-3 flex items-center gap-1.5">
                    Trial Jurisdictions
                  </h4>
                  <ul className="flex flex-col gap-2">
                    {selectedPractice.courts.map((court, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-white/70 font-sans font-light">
                        <Check className="w-3.5 h-3.5 text-legal-gold flex-shrink-0 mt-0.5" />
                        <span>{court}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

              {/* Final Booking Trigger CTA */}
              <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-[10px] text-white/40 font-sans tracking-wide max-w-sm text-center sm:text-left">
                  Need immediate counsel under these statutes? Schedule a private dispute strategy session.
                </p>
                <a
                  href="#booking"
                  onClick={() => setSelectedPractice(null)}
                  className="px-6 py-3 rounded bg-gold-gradient text-legal-black font-sans text-xs uppercase tracking-widest font-bold transition-all duration-300 w-full sm:w-auto text-center"
                >
                  Consult Advocate
                </a>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
