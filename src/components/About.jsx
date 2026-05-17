import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Users, Milestone, Award } from 'lucide-react';

const coreValues = [
  {
    icon: <ShieldCheck className="w-5 h-5 text-legal-gold" />,
    title: 'Absolute Integrity',
    desc: 'Uncompromising adherence to professional ethics and Bar Council rules in every case.',
  },
  {
    icon: <Users className="w-5 h-5 text-legal-gold" />,
    title: 'Client-Centric Advocacy',
    desc: 'Bespoke dispute resolution and litigation support tailored to individual and corporate goals.',
  },
  {
    icon: <Award className="w-5 h-5 text-legal-gold" />,
    title: 'Unrivaled Excellence',
    desc: 'Meticulous preparation, top-tier research, and aggressive courtroom trial representation.',
  },
];

const timelineMilestones = [
  {
    year: '2001',
    title: 'Chambers Founded',
    desc: 'Established civil trial and land dispute practice in George Town, Chennai.',
  },
  {
    year: '2008',
    title: 'High Court Appellate Integration',
    desc: 'Expanded representation to writ jurisdictions, criminal appeals, and commercial division benches.',
  },
  {
    year: '2015',
    title: 'Madurai Bench Establishment',
    desc: 'Opened permanent litigation chambers near Madras High Court Madurai Bench to serve southern Tamil Nadu.',
  },
  {
    year: '2022',
    title: 'Corporate & Cyber Expansion',
    desc: 'Incorporated digital forensics, corporate compliance, and startups intellectual property consulting.',
  },
];

export default function About() {
  return (
    <section id="about" className="relative w-full bg-[#070708] py-24 md:py-32 border-b border-legal-gold/10 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-legal-gold/3 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[300px] h-[300px] bg-legal-gold/3 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
          
          {/* Left Column: Brand Philosophy & Values */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="lg:col-span-6"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-legal-gold font-bold mb-4 font-sans heading-gold-underline-left">
              WHO WE ARE
            </p>
            <h2 className="text-3xl md:text-5xl font-serif text-white font-medium mb-8 leading-tight">
              A legacy of premium representation & legal mastery.
            </h2>
            
            <p className="text-sm md:text-base text-white/70 font-light leading-relaxed mb-10 font-sans">
              Founded over two decades ago in Chennai, Dakshin Law Chambers has emerged as one of the premier advocacy groups in Tamil Nadu. We represent major institutions, high-net-worth individuals, and family corporations. Our multi-disciplinary expertise enables us to navigate complex litigations and protect client legacies with absolute discretion.
            </p>

            {/* Core Values List */}
            <div className="flex flex-col gap-6">
              {coreValues.map((val, idx) => (
                <div key={idx} className="flex gap-4 p-4 rounded bg-legal-charcoal/20 border border-white/5">
                  <div className="w-10 h-10 rounded bg-legal-gold/10 flex items-center justify-center flex-shrink-0">
                    {val.icon}
                  </div>
                  <div>
                    <h3 className="font-serif text-base text-white font-medium mb-1">{val.title}</h3>
                    <p className="text-xs text-white/60 font-light leading-relaxed font-sans">{val.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Timeline Journey */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
            className="lg:col-span-6"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-legal-gold font-bold mb-4 font-sans heading-gold-underline-left">
              OUR CHRONOLOGY
            </p>
            <h2 className="text-3xl md:text-5xl font-serif text-white font-medium mb-8 leading-tight">
              Two decades of legal excellence.
            </h2>

            {/* Timeline Wrapper */}
            <div className="relative pl-6 md:pl-10 border-l border-legal-gold/25 flex flex-col gap-10 py-2">
              {timelineMilestones.map((milestone, idx) => (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  key={idx}
                  className="relative group"
                >
                  {/* Timeline Dot Indicator */}
                  <div className="absolute -left-[31px] md:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-legal-black border-2 border-legal-gold flex items-center justify-center transition-all duration-300 group-hover:scale-125 group-hover:bg-legal-gold">
                    <span className="w-1 h-1 rounded-full bg-white opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>

                  {/* Milestone Year Label */}
                  <span className="text-xs font-sans tracking-[0.25em] text-legal-gold font-bold block mb-1">
                    {milestone.year}
                  </span>
                  
                  {/* Title & Description */}
                  <h3 className="font-serif text-lg text-white font-semibold mb-2 group-hover:text-legal-gold transition-colors duration-300">
                    {milestone.title}
                  </h3>
                  <p className="text-xs md:text-sm text-white/55 font-light leading-relaxed font-sans">
                    {milestone.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
