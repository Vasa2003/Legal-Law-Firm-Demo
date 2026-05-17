import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'How are Dakshin Chambers consultation fees structured?',
    answer: 'Dakshin Law Chambers operates on a tiered premium billing structure. Initial strategic case assessments are conducted at a fixed consultation retainer. Active litigation representation is billed under custom retainers or standard per-appearance schedules, fully compliant with Bar Council rules. We provide detailed fee estimates in advance with no hidden costs.',
  },
  {
    question: 'How long does a typical Madras High Court appellate case take?',
    answer: 'Appellate jurisdictions vary based on board backlog. A civil or writ petition typically obtains a preliminary hearing and interim stay orders within 7 to 15 days of filing. Final disposal of arguments varies from 6 months to 2 years. Our team emphasizes strategic early disposal pleadings to minimize delays.',
  },
  {
    question: 'What documentation is required for a property title verification review?',
    answer: 'For a comprehensive encumbrance vetting, we require: (1) Parent title deeds dating back 30 years, (2) Patta documents and chitta registry copies, (3) Encumbrance Certificates (EC) for the past 30 years, (4) Approved layout plans and land classification certificates, and (5) Property tax receipts. Original documents are scanned and instantly returned to clients.',
  },
  {
    question: 'Can you represent clients residing outside Tamil Nadu or overseas NRIs?',
    answer: 'Yes. A significant portion of our corporate and land partition clients reside outside Tamil Nadu or are overseas NRIs. We facilitate remote legal strategizing via secured teleconferences, enable Power of Attorney (PoA) representations, and manage all trial filings and appearances through our Chennai and Madurai offices.',
  },
  {
    question: 'Do you offer emergency legal support for bail or property seizures?',
    answer: 'Yes. We run a dedicated emergency litigation panel. For immediate legal threats such as unexpected compliance audits, illegal developer encroachments, or filing urgent anticipatory bail petitions before the Court of Sessions or Madras High Court Bench, clients can access our senior associate on call via our hotline.',
  },
];

function FAQItem({ item, isOpen, onClick }) {
  return (
    <div className="glass-panel rounded border border-white/5 overflow-hidden transition-all duration-350">
      
      {/* Question Header button trigger */}
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between p-6 text-left focus:outline-none hover:bg-legal-charcoal/30 transition-colors"
      >
        <span className="font-serif text-base sm:text-lg text-white font-medium pr-4 group-hover:text-legal-gold">
          {item.question}
        </span>
        <ChevronDown
          className={`w-5 h-5 text-legal-gold flex-shrink-0 transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {/* Answer Expand Panel */}
      <div
        className={`transition-all duration-500 ease-in-out ${
          isOpen ? 'max-h-[300px] border-t border-white/5' : 'max-h-0'
        } overflow-hidden`}
      >
        <div className="p-6 text-xs sm:text-sm text-white/70 font-light leading-relaxed font-sans bg-legal-black/20">
          {item.answer}
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="relative w-full bg-[#070708] py-24 md:py-32 border-b border-legal-gold/10 overflow-hidden">
      
      {/* Background glow blur */}
      <div className="absolute top-1/2 right-0 w-[300px] h-[300px] bg-legal-gold/2 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <p className="text-xs uppercase tracking-[0.3em] text-legal-gold font-bold mb-4 font-sans heading-gold-underline">
            CHAMBERS KNOWLEDGE BASE
          </p>
          <h2 className="text-3xl md:text-5xl font-serif text-white font-medium">
            Frequently Answered Concerns
          </h2>
          <p className="text-xs md:text-sm text-white/50 font-sans tracking-wide mt-4">
            Answers to common administrative, timeline, and consultation queries regarding Tamil Nadu courtroom and advisory processes.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="flex flex-col gap-4">
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              item={faq}
              isOpen={openIndex === index}
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
