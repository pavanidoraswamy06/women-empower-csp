import React, { useState } from 'react';
import { 
  BookOpen, 
  Wallet, 
  Scale, 
  AlertTriangle, 
  Target, 
  Award, 
  MapPin, 
  Building2, 
  CheckCircle2,
  HelpCircle,
  Lightbulb
} from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';

interface AboutProjectProps {
  language: Language;
}

export const AboutProject: React.FC<AboutProjectProps> = ({ language }) => {
  const [activeTab, setActiveTab] = useState<'empowerment' | 'rural' | 'objectives'>('empowerment');
  const t = translations[language];

  return (
    <section id="about" className="py-20 bg-slate-50/50 dark:bg-slate-900/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 mb-3">
            <Award className="w-3.5 h-3.5" />
            <span>{t.about.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {t.about.title}
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300 text-sm sm:text-base">
            {t.about.subtitle}
          </p>
        </div>

        {/* Academic Institutional Attribution Banner */}
        <div className="mb-12 p-6 rounded-2xl bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 text-white shadow-lg relative overflow-hidden">
          <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-emerald-500/10 blur-2xl pointer-events-none" />
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative z-10">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center text-emerald-300 shrink-0 border border-white/20">
                <Building2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">
                  {t.about.institution}
                </h3>
                <p className="text-xs text-emerald-200">
                  {t.about.academicYear} · Guided by R. PRASHANTHI (M.Tech, Ph.D.)
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs bg-white/10 backdrop-blur-md px-3.5 py-2 rounded-xl border border-white/10">
              <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Balaji Nagar, Padmavati Nagar, Saraswathi Nagar & Kodavalur</span>
            </div>
          </div>
        </div>

        {/* Interactive Tabs */}
        <div className="flex items-center justify-center gap-2 mb-10 overflow-x-auto pb-2">
          <button
            onClick={() => setActiveTab('empowerment')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              activeTab === 'empowerment'
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
          >
            {language === 'en' ? 'Core Pillars of Empowerment' : 'సాధికారత ప్రాథమిక మూలస్తంభాలు'}
          </button>
          <button
            onClick={() => setActiveTab('rural')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              activeTab === 'rural'
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
          >
            {language === 'en' ? 'Rural & Community Challenges' : 'గ్రామీణ ప్రాంత సవాళ్లు'}
          </button>
          <button
            onClick={() => setActiveTab('objectives')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              activeTab === 'objectives'
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
          >
            {language === 'en' ? 'CSP Objectives' : 'ప్రాజెక్ట్ లక్ష్యాలు'}
          </button>
        </div>

        {/* Tab 1: Core Pillars & Definition */}
        {activeTab === 'empowerment' && (
          <div className="space-y-8">
            {/* Definition Box */}
            <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-xs">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-950/60 flex items-center justify-center text-purple-600 dark:text-purple-400 shrink-0">
                  <Lightbulb className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {t.about.whatIsEmpowermentTitle}
                  </h3>
                  <p className="mt-2 text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                    {t.about.whatIsEmpowermentDesc}
                  </p>
                </div>
              </div>
            </div>

            {/* 3 Pillars Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Pillar 1: Education */}
              <div className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-4">
                  <BookOpen className="w-6 h-6" />
                </div>
                <h4 className="text-base font-bold text-slate-900 dark:text-white">
                  {t.about.pillars[0].title}
                </h4>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {t.about.pillars[0].desc}
                </p>
              </div>

              {/* Pillar 2: Financial Independence */}
              <div className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-xl bg-teal-50 dark:bg-teal-950/60 flex items-center justify-center text-teal-600 dark:text-teal-400 mb-4">
                  <Wallet className="w-6 h-6" />
                </div>
                <h4 className="text-base font-bold text-slate-900 dark:text-white">
                  {t.about.pillars[1].title}
                </h4>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {t.about.pillars[1].desc}
                </p>
              </div>

              {/* Pillar 3: Equal Opportunities */}
              <div className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-xl bg-purple-50 dark:bg-purple-950/60 flex items-center justify-center text-purple-600 dark:text-purple-400 mb-4">
                  <Scale className="w-6 h-6" />
                </div>
                <h4 className="text-base font-bold text-slate-900 dark:text-white">
                  {t.about.pillars[2].title}
                </h4>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {t.about.pillars[2].desc}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Rural & Community Challenges */}
        {activeTab === 'rural' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-500" />
                <span>{t.about.ruralChallengesTitle}</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                {language === 'en'
                  ? 'Through in-person visits to Balaji Nagar and Padmavati Nagar in Nellore district, our team documented key friction points preventing women from reaching their full potential:'
                  : 'నెల్లూరు జిల్లా బాలాజీ నగర్ మరియు పద్మావతి నగర్ ప్రాంతాలలో నిర్వహించిన ప్రత్యక్ష సర్వే ద్వారా మహిళల ప్రగతికి ఆటంకంగా ఉన్న ప్రధాన అంశాలు:'}
              </p>
              <div className="space-y-3 pt-2">
                {t.about.ruralChallenges.map((challenge, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80"
                  >
                    <span className="w-6 h-6 rounded-full bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-400 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      {index + 1}
                    </span>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-medium">
                      {challenge}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-md">
                <img
                  src="/assets/aistudio/IMG-20261031-WA0073_628688fc.jpg"
                  alt="Fieldwork door-to-door survey in Nellore"
                  className="w-full h-80 object-cover"
                />
                <div className="p-4 bg-white dark:bg-slate-800 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    {language === 'en' ? 'Direct Field Interaction' : 'ప్రత్యక్ష క్షేత్ర పరిశీలన'}:
                  </span>{' '}
                  {language === 'en'
                    ? 'Surveying local residents in Balaji Nagar, Nellore on financial & digital hurdles.'
                    : 'నెల్లూరు బాలాజీ నగర్‌లో స్థానిక మహిళతో ఆర్థిక మరియు సాంకేతిక ఇబ్బందులపై ముఖాముఖి.'}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: CSP Objectives */}
        {activeTab === 'objectives' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-md">
                <img
                  src="/assets/aistudio/IMG_20261101_180759_c4d0ae24.jpg"
                  alt="Student presenter addressing awareness assembly"
                  className="w-full h-80 object-cover"
                />
                <div className="p-4 bg-white dark:bg-slate-800 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    {language === 'en' ? 'Community Action' : 'సమాజ కార్యాచరణ'}:
                  </span>{' '}
                  {language === 'en'
                    ? 'Student coordinator delivering empowerment talk in Padmavati Nagar, Nellore.'
                    : 'పద్మావతి నగర్, నెల్లూరులో మహిళా సాధికారతపై అవగాహన సదస్సు నిర్వహిస్తున్న దృశ్యం.'}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2 space-y-4">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Target className="w-5 h-5 text-emerald-600" />
                <span>{t.about.objectivesTitle}</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                {language === 'en'
                  ? 'Our B.Tech Community Service Project was planned with measurable, actionable objectives to bring tangible awareness to rural women and girls:'
                  : 'మా బి.టెక్ కమ్యూనిటీ సర్వీస్ ప్రాజెక్ట్ మహిళలలో మరియు ఆడపిల్లలలో స్పష్టమైన మార్పు తీసుకొచ్చేందుకు రూపొందించిన నిర్దిష్ట లక్ష్యాలు:'}
              </p>
              <div className="space-y-3 pt-2">
                {t.about.objectives.map((obj, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80"
                  >
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-medium">
                      {obj}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
