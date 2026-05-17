import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';

// Core layout helpers
import CustomCursor from './components/CustomCursor';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import WhatsAppCTA from './components/WhatsAppCTA';

// Page sections
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import About from './components/About';
import PracticeAreas from './components/PracticeAreas';
import TeamShowcase from './components/TeamShowcase';
import CaseSuccess from './components/CaseSuccess';
import VideoIntro from './components/VideoIntro';
import Testimonials from './components/Testimonials';
import Blog from './components/Blog';
import FAQ from './components/FAQ';
import BookingForm from './components/BookingForm';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {/* Brand Intro Loader */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <Loader onFinish={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {!isLoading && (
        <div className="relative min-h-screen bg-legal-black overflow-x-hidden text-white selection:bg-legal-gold selection:text-legal-black">
          
          {/* Soft Interactive Custom Spotlight Follower */}
          <CustomCursor />

          {/* Floating Action CTA: WhatsApp & Sticky Mobile CTAs */}
          <WhatsAppCTA />

          {/* Premium Sticky blurred Header navbar */}
          <Navbar />

          {/* Page Sections Assembly */}
          <main>
            
            {/* Section 1: Cinematic Full-Screen Parallax Hero */}
            <Hero />

            {/* Section 2: Trust-building Certifications & Badges */}
            <TrustBar />

            {/* Section 3: Split layout About & Interactive Milestones Timeline */}
            <About />

            {/* Section 4: Grid Card Practice Chambers & Interactive Dialog Details */}
            <PracticeAreas />

            {/* Section 5: Senior Counsel Profiles & Dossiers details sheet */}
            <TeamShowcase />

            {/* Section 6: Notable Courtroom Precedents & Large Success Stats */}
            <CaseSuccess />

            {/* Section 7: Immersive Video Playback Intro Mockup */}
            <VideoIntro />

            {/* Section 8: Testimonial review cards auto-sliding carousel */}
            <Testimonials />

            {/* Section 9: Magazine-Style Legal insight briefs */}
            <Blog />

            {/* Section 10: Spring Accordion FAQ Concerns */}
            <FAQ />

            {/* Section 11: Schedule strategy Form & Golden Confetti success receipts */}
            <BookingForm />

            {/* Section 12: Interactive Regional Branch Selector Maps */}
            <ContactSection />

          </main>

          {/* Section 13: BCI rules Disclaimer & Social footprints */}
          <Footer />

        </div>
      )}
    </>
  );
}
