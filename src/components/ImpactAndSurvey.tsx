import React from 'react';
import { 
  Users, 
  HelpCircle, 
  TrendingUp, 
  CheckCircle2, 
  Sparkles, 
  Quote, 
  MapPin, 
  Info,
  Award
} from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';
import { sampleCaseStudies, surveyFindings } from '../data/content';

interface ImpactAndSurveyProps {
  language: Language;
  onOpenQuiz: () => void;
}

export const ImpactAndSurvey: React.FC<ImpactAndSurveyProps> = ({
  language,
  onOpenQuiz,
}) => {
  const t = translations[language];

  return (
    <section id="impact" className="py-20 relative bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 mb-3">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>{t.impact.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {t.impact.title}
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300 text-sm sm:text-base">
            {t.impact.subtitle}
          </p>
        </div>

        {/* Academic Ethics Disclaimer Banner */}
        <div className="mb-12 p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 flex items-start gap-3">
          <Info className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <p className="text-xs text-amber-800 dark:text-amber-300 leading-relaxed">
            {t.impact.disclaimer}
          </p>
        </div>

        {/* Key Survey Findings Grid */}
        <div className="mb-16">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
            {t.impact.surveyHeading}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {surveyFindings.map((finding) => (
              <div
                key={finding.id}
                className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-xs hover:shadow-md transition-shadow"
              >
                <div className="text-3xl sm:text-4xl font-extrabold text-emerald-600 dark:text-emerald-400 mb-2">
                  {finding.metric}
                </div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-2 leading-snug">
                  {language === 'en' ? finding.label : finding.labelTe}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {language === 'en' ? finding.description : finding.descriptionTe}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Case Studies / Qualitative Observations */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              {language === 'en'
                ? 'Fieldwork Observations & Case Studies'
                : 'క్షేత్రస్థాయి కేస్ స్టడీలు & అనుభవాలు'}
            </h3>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300">
              {language === 'en' ? 'Sample Field Profiles' : 'నమూనా అధ్యయనాలు'}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {sampleCaseStudies.map((item) => (
              <div
                key={item.id}
                className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-rose-500 font-semibold mb-2">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{item.location}</span>
                  </div>

                  <h4 className="text-base font-bold text-slate-900 dark:text-white mb-2 leading-snug">
                    {language === 'en' ? item.title : item.titleTe}
                  </h4>

                  <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 mb-3">
                    {item.participant} ·{' '}
                    <span>{language === 'en' ? item.focusArea : item.focusAreaTe}</span>
                  </p>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                    {language === 'en' ? item.narrative : item.narrativeTe}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-700/60 bg-emerald-50/50 dark:bg-emerald-950/20 p-3 rounded-xl text-xs text-emerald-900 dark:text-emerald-200">
                  <span className="font-bold">
                    {language === 'en' ? 'Field Takeaway:' : 'క్షేత్ర పరిశీలన ఫలితం:'}
                  </span>{' '}
                  {language === 'en' ? item.keyTakeaway : item.keyTakeawayTe}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Quiz Trigger Banner */}
        <div className="rounded-3xl bg-gradient-to-r from-purple-800 via-indigo-900 to-slate-900 text-white p-8 sm:p-12 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-2xl space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white/10 text-purple-200 border border-white/20">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.quiz.badge}</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              {t.quiz.title}
            </h3>
            <p className="text-xs sm:text-sm text-purple-200/90 leading-relaxed">
              {t.quiz.subtitle}
            </p>
          </div>

          <button
            onClick={onOpenQuiz}
            className="px-6 py-3.5 rounded-xl text-xs sm:text-sm font-bold bg-white text-purple-900 hover:bg-purple-50 transition-all hover:scale-105 shadow-md shrink-0 cursor-pointer flex items-center gap-2"
          >
            <HelpCircle className="w-4 h-4" />
            <span>{t.quiz.startBtn}</span>
          </button>
        </div>
      </div>
    </section>
  );
};
