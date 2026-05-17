import React from 'react';
import { ShieldCheck, ShieldAlert, Award, FileText, Scale } from 'lucide-react';
import { motion } from 'framer-motion';

const affiliations = [
  {
    icon: <Scale className="w-6 h-6 text-legal-gold" />,
    title: 'BAR COUNCIL OF TN & PUDUCHERRY',
    desc: 'Registered Senior Advocates & Litigators',
  },
  {
    icon: <Award className="w-6 h-6 text-legal-gold" />,
    title: 'MADRAS HIGH COURT ADVOCATES ASSOC.',
    desc: 'Elite Lifetime Institutional Members',
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-legal-gold" />,
    title: 'SUPREME COURT BAR ASSOCIATION',
    desc: 'Representations at India\'s Apex Court',
  },
  {
    icon: <FileText className="w-6 h-6 text-legal-gold" />,
    title: 'ISO 9001:2015 CERTIFIED CHAMBERS',
    desc: 'Global Standards in Legal Consultancy',
  },
];

export default function TrustBar() {
  return (
    <section className="relative w-full bg-[#0B0B0C] py-12 border-b border-legal-gold/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {affiliations.map((item, index) => (
            <motion.div
              whileHover={{ y: -3 }}
              transition={{ duration: 0.3 }}
              key={index}
              className="flex items-start gap-4 p-5 rounded bg-legal-charcoal/30 border border-legal-gold/5 shadow-luxury-glow hover:border-legal-gold/25 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded bg-legal-gold/5 flex items-center justify-center flex-shrink-0 border border-legal-gold/10">
                {item.icon}
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] sm:text-xs font-sans tracking-[0.15em] text-white font-bold mb-1">
                  {item.title}
                </span>
                <span className="text-[10px] text-white/50 font-sans tracking-wide">
                  {item.desc}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
