import React from 'react';
import { motion } from 'framer-motion';
import { Scale, Trophy, TrendingUp, Compass, Award } from 'lucide-react';

const successStories = [
  {
    icon: <Trophy className="w-5 h-5 text-legal-gold" />,
    domain: 'Commercial Property Appeal',
    title: 'Heritage Estate Partition Verdict',
    result: 'Secured full partition decree for a 120-acre heritage estate in Coimbatore, preserving a century-old ancestral family partnership valued at Rs. 280 Crores.',
    highlights: ['Trial Court decree reversed at High Court Division Bench', 'Secured interim protection against commercial development', 'Settled mutual partition with zero tax encumbrances'],
  },
  {
    icon: <TrendingUp className="w-5 h-5 text-legal-gold" />,
    domain: 'Fintech Taxation',
    title: 'Arbitrary GST Assessment Annulled',
    result: 'Successfully represented an enterprise technology startup at the Tax Tribunal, quashing an arbitrary GST demand assessment of Rs. 42 Crores.',
    highlights: ['Challenged input tax credit classification', 'Procured absolute administrative stay order within 10 days', 'Precedent set for digital services tax levies in TN'],
  },
  {
    icon: <Compass className="w-5 h-5 text-legal-gold" />,
    domain: 'White-Collar Crime Defense',
    title: 'High-Profile Trial Bail Clearance',
    result: 'Secured absolute anticipatory bail and successfully quashed arbitrary criminal conspiracy allegations against corporate directors in a major banking enquiry.',
    highlights: ['Procured emergency interim protection at High Court', 'Quashed electronic evidence violations in compliance search', 'Zero operational halt to enterprise activities'],
  },
];

const milestones = [
  { value: 'Rs. 1,200 Cr+', label: 'Client Asset Value Protected' },
  { value: '250+', label: 'Madras HC Reported Judgments' },
  { value: '99.2%', label: 'Appellate Division Success Ratio' },
];

export default function CaseSuccess() {
  return (
    <section className="relative w-full bg-[#0B0B0C] py-24 md:py-32 border-b border-legal-gold/10 overflow-hidden">
      
      {/* Glow aura */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-legal-gold/2 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          
          {/* Left Column: Achievement Counters & Brand Power */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-legal-gold font-bold mb-4 font-sans heading-gold-underline-left">
              CASE SUCCESS RECORD
            </p>
            <h2 className="text-3xl md:text-5xl font-serif text-white font-medium mb-6 leading-tight">
              Precedent-setting trial results.
            </h2>
            <p className="text-sm text-white/55 font-light leading-relaxed mb-10 font-sans">
              Dakshin Chambers does not just litigate; we set judicial precedents. Our appellate records and reported verdicts reflect our dedication to meticulous legal analysis and uncompromising advocacy.
            </p>

            {/* Achievement Blocks */}
            <div className="flex flex-col gap-8">
              {milestones.map((m, idx) => (
                <div key={idx} className="flex flex-col border-l-2 border-legal-gold/30 pl-6 py-1 hover:border-legal-gold transition-colors duration-300">
                  <span className="text-3xl md:text-4xl font-serif text-white font-bold select-none">{m.value}</span>
                  <span className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-white/40 mt-1 font-semibold">{m.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Case Success Story Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
            className="lg:col-span-7 flex flex-col gap-6"
          >
            {successStories.map((story, index) => (
              <motion.div
                whileHover={{ x: 6 }}
                transition={{ duration: 0.3 }}
                key={index}
                className="glass-panel p-6 md:p-8 rounded border border-white/5 hover:border-legal-gold/25 transition-all duration-300 relative group"
              >
                {/* Accent Tag */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded bg-legal-gold/5 flex items-center justify-center border border-legal-gold/10">
                    {story.icon}
                  </div>
                  <span className="text-[9px] font-sans uppercase tracking-[0.25em] text-legal-gold font-bold">
                    {story.domain}
                  </span>
                </div>

                {/* Case Title */}
                <h3 className="font-serif text-lg md:text-xl text-white font-semibold mb-3 group-hover:text-legal-gold transition-colors duration-300">
                  {story.title}
                </h3>
                
                {/* Result paragraph */}
                <p className="text-xs md:text-sm text-white/70 font-light leading-relaxed font-sans mb-4">
                  {story.result}
                </p>

                {/* Highlights tags */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                  {story.highlights.map((h, i) => (
                    <span key={i} className="text-[9px] font-sans tracking-wide text-white/45 bg-legal-black border border-white/5 px-2.5 py-1 rounded">
                      • {h}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
