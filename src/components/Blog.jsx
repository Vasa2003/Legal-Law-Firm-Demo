import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Calendar, ArrowUpRight, User } from 'lucide-react';

const articles = [
  {
    category: 'Cyber & IT Law',
    title: 'WhatsApp Evidence Admissibility under IT Act Section 65B',
    desc: 'An in-depth analysis of recent Madras High Court judgments regarding electronic logs, encryption hashes, and certificate requirements during trial stage proceedings.',
    date: 'May 12, 2026',
    author: 'Adv. K. Subramanian',
    readTime: '6 min read',
  },
  {
    category: 'Matrimonial Law',
    title: 'Mutual Consent Divorces: Strategic Asset Division Protocols',
    desc: 'Understanding the cooling-off waiver, custody sharing dynamics, and tax-efficient joint asset partition deed formulations under modern family jurisprudence.',
    date: 'Apr 28, 2026',
    author: 'Adv. M. Krishnan',
    readTime: '5 min read',
  },
  {
    category: 'Corporate Insolvency',
    title: 'SARFAESI vs. DRT Jurisdictions in Startup Debt Default Actions',
    desc: 'A comparative handbook on asset recovery mechanisms, moratorium protection clauses, and pre-insolvency restructuring parameters for executive directors.',
    date: 'Mar 15, 2026',
    author: 'Adv. R. Pillai',
    readTime: '8 min read',
  },
];

export default function Blog() {
  return (
    <section id="articles" className="relative w-full bg-[#0B0B0C] py-24 md:py-32 border-b border-legal-gold/10 overflow-hidden">
      
      {/* Background soft glow spots */}
      <div className="absolute top-1/4 left-0 w-[400px] h-[400px] bg-legal-gold/2 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-24">
          <p className="text-xs uppercase tracking-[0.3em] text-legal-gold font-bold mb-4 font-sans heading-gold-underline">
            LEGAL INSIGHTS & BRIEFINGS
          </p>
          <h2 className="text-3xl md:text-5xl font-serif text-white font-medium">
            Chambers Publications
          </h2>
          <p className="text-xs md:text-sm text-white/50 font-sans tracking-wide mt-4">
            Critical analysis and advisory papers compiled by our senior advocates, offering institutional analysis on contemporary Indian law changes.
          </p>
        </div>

        {/* Magazine Style Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Massive Featured Article Banner */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="lg:col-span-7 h-full"
          >
            <div className="glass-panel p-8 md:p-12 rounded border border-legal-gold/20 hover:border-legal-gold/35 transition-all duration-500 h-full flex flex-col justify-between group relative overflow-hidden">
              {/* Highlight Tag */}
              <div>
                <div className="flex items-center gap-2 mb-6">
                  <span className="w-2 h-2 rounded-full bg-legal-gold animate-pulse" />
                  <span className="text-[10px] font-sans tracking-[0.2em] text-legal-gold uppercase font-bold">
                    Featured Publication
                  </span>
                </div>

                {/* Article Header info */}
                <div className="flex items-center gap-4 text-xs text-white/40 font-sans mb-4">
                  <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /> May 16, 2026</span>
                  <span>•</span>
                  <span className="flex items-center gap-1.5"><User className="w-3.5 h-3.5" /> Adv. Rajasekharan Pillai</span>
                </div>

                {/* Title */}
                <h3 className="font-serif text-2xl md:text-4xl text-white font-semibold leading-snug mb-4 group-hover:text-legal-gold transition-colors duration-300">
                  RERA Title Vetting & Developer Joint-Ventures in Tamil Nadu
                </h3>

                {/* Description snippet */}
                <p className="text-xs md:text-sm text-white/60 font-sans font-light leading-relaxed mb-8">
                  A definitive legal handbook exploring structural RERA regulations, mandatory partition registration mandates, land acquisition exemptions, and arbitration strategies under the Real Estate Regulation Act of 2016 for developers and corporate land buyers.
                </p>
              </div>

              {/* Trigger Button Link */}
              <div className="flex items-center justify-between pt-6 border-t border-white/5 mt-auto">
                <span className="text-[10px] uppercase tracking-widest text-white/40 font-sans font-bold">
                  12 Min Read • Detailed Handbook
                </span>
                <span className="w-10 h-10 rounded-full border border-white/15 group-hover:border-legal-gold group-hover:text-legal-gold flex items-center justify-center transition-all duration-300">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Grid Rows of Article Briefings */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            {articles.map((item, idx) => (
              <div
                key={idx}
                className="glass-panel p-6 md:p-8 rounded border border-white/5 hover:border-legal-gold/25 transition-all duration-300 group cursor-pointer"
              >
                {/* Meta details tag bar */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[9px] font-sans tracking-[0.2em] text-legal-gold uppercase font-bold">
                    {item.category}
                  </span>
                  <span className="text-[9px] font-sans text-white/40">
                    {item.readTime}
                  </span>
                </div>

                {/* Title */}
                <h4 className="font-serif text-lg text-white font-semibold mb-2 group-hover:text-legal-gold transition-colors duration-300">
                  {item.title}
                </h4>

                {/* Description */}
                <p className="text-xs text-white/50 font-sans leading-relaxed line-clamp-2 mb-4 group-hover:text-white/70 transition-colors duration-300">
                  {item.desc}
                </p>

                {/* Footer and Author */}
                <div className="flex items-center justify-between pt-3 border-t border-white/5 text-[9px] text-white/40 font-sans">
                  <span>{item.date}</span>
                  <span className="font-semibold text-white/60">By {item.author}</span>
                </div>
              </div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
