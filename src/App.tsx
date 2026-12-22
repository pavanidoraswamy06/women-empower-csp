/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Language, Theme } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutProject } from './components/AboutProject';
import { EducationSection } from './components/EducationSection';
import { SkillDevelopment } from './components/SkillDevelopment';
import { FinancialAwareness } from './components/FinancialAwareness';
import { WomensRights } from './components/WomensRights';
import { GovernmentSchemes } from './components/GovernmentSchemes';
import { FieldworkGallery } from './components/FieldworkGallery';
import { ImpactAndSurvey } from './components/ImpactAndSurvey';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';
import { SosModal } from './components/SosModal';
import { InteractiveQuizModal } from './components/InteractiveQuizModal';

export default function App() {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('we_language');
    return (saved === 'te' || saved === 'en') ? saved : 'en';
  });

  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('we_theme');
    return (saved === 'dark' || saved === 'light') ? saved : 'light';
  });

  const [isSosOpen, setIsSosOpen] = useState(false);
  const [isQuizOpen, setIsQuizOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('we_language', language);
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    localStorage.setItem('we_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-200">
      {/* Navigation Bar */}
      <Navbar
        language={language}
        setLanguage={setLanguage}
        theme={theme}
        setTheme={setTheme}
        onOpenSos={() => setIsSosOpen(true)}
      />

      <main>
        {/* Hero Section */}
        <Hero language={language} />

        {/* About Project Section */}
        <AboutProject language={language} />

        {/* Education & Literacy Section */}
        <EducationSection language={language} />

        {/* Skill Development Section */}
        <SkillDevelopment language={language} />

        {/* Financial Awareness & Savings Section */}
        <FinancialAwareness language={language} />

        {/* Women's Rights, Helplines & Safety Section */}
        <WomensRights language={language} />

        {/* Government Schemes Directory */}
        <GovernmentSchemes language={language} />

        {/* Community Fieldwork Photo Gallery */}
        <FieldworkGallery language={language} />

        {/* Impact, Survey Observations & Quiz Trigger */}
        <ImpactAndSurvey
          language={language}
          onOpenQuiz={() => setIsQuizOpen(true)}
        />

        {/* College & Project Information + Feedback Form */}
        <ContactSection language={language} />
      </main>

      {/* Footer */}
      <Footer
        language={language}
        onOpenSos={() => setIsSosOpen(true)}
      />

      {/* Floating Back to Top Button */}
      <BackToTop />

      {/* 24/7 Emergency SOS Modal */}
      {isSosOpen && (
        <SosModal
          language={language}
          onClose={() => setIsSosOpen(false)}
        />
      )}

      {/* Interactive Women's Rights & Financial Quiz Modal */}
      {isQuizOpen && (
        <InteractiveQuizModal
          language={language}
          onClose={() => setIsQuizOpen(false)}
        />
      )}
    </div>
  );
}
