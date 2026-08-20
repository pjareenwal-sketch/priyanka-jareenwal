/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { SkillsSection } from './components/SkillsSection';
import { ProcessSection } from './components/ProcessSection';
import { PortfolioSection } from './components/PortfolioSection';
import { WhyWorkWithMe } from './components/WhyWorkWithMe';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { CtaSection } from './components/CtaSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { QuickInquiryModal } from './components/QuickInquiryModal';

export default function App() {
  const [isQuickInquiryOpen, setIsQuickInquiryOpen] = useState(false);
  const [contactInitialService, setContactInitialService] = useState<string>('');
  const [contactInitialMessage, setContactInitialMessage] = useState<string>('');

  const handleScrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectServiceForContact = (serviceTitle: string) => {
    setContactInitialService(serviceTitle);
    setContactInitialMessage(`Hi Priyanka, I would like to discuss your "${serviceTitle}" service for my business.`);
    handleScrollToSection('contact');
  };

  const handleSelectProjectForContact = (projectTitle: string) => {
    setContactInitialService('Social Media Marketing');
    setContactInitialMessage(`Hi Priyanka, I saw your showcase project "${projectTitle}" and would love to discuss a similar campaign strategy for my brand.`);
    handleScrollToSection('contact');
  };

  const handleApplyScopeFromModal = (scopeSummary: string, selectedServices: string[]) => {
    if (selectedServices.length > 0) {
      setContactInitialService(selectedServices[0]);
    }
    setContactInitialMessage(scopeSummary);
    handleScrollToSection('contact');
  };

  return (
    <div className="min-h-screen bg-[#090D1A] text-slate-100 selection:bg-indigo-600 selection:text-white flex flex-col">
      {/* Top Navbar */}
      <Navbar onOpenQuickInquiry={() => setIsQuickInquiryOpen(true)} />

      {/* Main Content Area */}
      <main className="flex-grow">
        {/* 1. Hero Section */}
        <HeroSection
          onExplorePortfolio={() => handleScrollToSection('portfolio')}
          onWorkWithMe={() => handleScrollToSection('contact')}
        />

        {/* 2. About Me Section */}
        <AboutSection onContactClick={() => handleScrollToSection('contact')} />

        {/* 3. Services Section */}
        <ServicesSection onSelectServiceForContact={handleSelectServiceForContact} />

        {/* 4. My Skills Section */}
        <SkillsSection />

        {/* 5. My Process Section (01 Discover, 02 Strategy, 03 Create, 04 Grow) */}
        <ProcessSection />

        {/* 6. Portfolio / Selected Work Section */}
        <PortfolioSection onSelectProjectForContact={handleSelectProjectForContact} />

        {/* 7. Why Work With Me */}
        <WhyWorkWithMe />

        {/* 8. Experience / Training Timeline */}
        <ExperienceTimeline />

        {/* 9. High Impact CTA Banner */}
        <CtaSection onCtaClick={() => handleScrollToSection('contact')} />

        {/* 10. Contact Section */}
        <ContactSection
          initialService={contactInitialService}
          initialMessage={contactInitialMessage}
        />
      </main>

      {/* Footer */}
      <Footer />

      {/* Quick Campaign Scope Modal */}
      <QuickInquiryModal
        isOpen={isQuickInquiryOpen}
        onClose={() => setIsQuickInquiryOpen(false)}
        onApplyScope={handleApplyScopeFromModal}
      />
    </div>
  );
}
