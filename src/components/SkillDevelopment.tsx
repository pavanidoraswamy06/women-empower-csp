import React, { useState } from 'react';
import { 
  Laptop, 
  Scissors, 
  Sparkles, 
  Briefcase, 
  Globe, 
  Wallet, 
  Clock, 
  TrendingUp, 
  Wrench, 
  X, 
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import { Language, SkillTrack } from '../types';
import { translations } from '../data/translations';
import { skillTracks } from '../data/content';

interface SkillDevelopmentProps {
  language: Language;
}

export const SkillDevelopment: React.FC<SkillDevelopmentProps> = ({ language }) => {
  const [selectedSkill, setSelectedSkill] = useState<SkillTrack | null>(null);
  const t = translations[language];

  const getSkillIcon = (iconName: string) => {
    switch (iconName) {
      case 'Laptop':
        return <Laptop className="w-6 h-6" />;
      case 'Scissors':
        return <Scissors className="w-6 h-6" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6" />;
      case 'Briefcase':
        return <Briefcase className="w-6 h-6" />;
      case 'Globe':
        return <Globe className="w-6 h-6" />;
      case 'Wallet':
      default:
        return <Wallet className="w-6 h-6" />;
    }
  };

  return (
    <section id="skills" className="py-20 relative bg-slate-50/60 dark:bg-slate-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.skills.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {t.skills.title}
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300 text-sm sm:text-base">
            {t.skills.subtitle}
          </p>
        </div>

        {/* 6 Skill Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillTracks.map((skill) => (
            <div
              key={skill.id}
              className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-purple-50 dark:bg-purple-950/60 flex items-center justify-center text-purple-600 dark:text-purple-400 mb-4 group-hover:scale-105 transition-transform">
                  {getSkillIcon(skill.icon)}
                </div>

                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                  {language === 'en' ? skill.title : skill.titleTe}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4 line-clamp-3">
                  {language === 'en' ? skill.description : skill.descriptionTe}
                </p>

                {/* Duration & Outcome badges */}
                <div className="space-y-1.5 py-2 border-t border-slate-100 dark:border-slate-700/60 text-xs">
                  <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                    <Clock className="w-3.5 h-3.5 text-purple-500" />
                    <span>
                      <strong className="text-slate-700 dark:text-slate-200">
                        {t.skills.durationLabel}
                      </strong>{' '}
                      {skill.duration}
                    </span>
                  </div>
                  <div className="flex items-start gap-2 text-slate-500 dark:text-slate-400">
                    <TrendingUp className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="line-clamp-1">
                      <strong className="text-slate-700 dark:text-slate-200">
                        {t.skills.careerPathLabel}
                      </strong>{' '}
                      {language === 'en' ? skill.potentialRoles : skill.potentialRolesTe}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-4 mt-2">
                <button
                  onClick={() => setSelectedSkill(skill)}
                  className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold text-purple-700 dark:text-purple-300 bg-purple-50 dark:bg-purple-950/60 hover:bg-purple-100 dark:hover:bg-purple-900/60 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>{t.skills.learnMore}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Skill Details Interactive Modal */}
        {selectedSkill && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200 dark:border-slate-800 max-h-[90vh] overflow-y-auto">
              {/* Close Button */}
              <button
                onClick={() => setSelectedSkill(null)}
                className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Header */}
              <div className="flex items-center gap-4 mb-5">
                <div className="w-12 h-12 rounded-2xl bg-purple-100 dark:bg-purple-950/80 flex items-center justify-center text-purple-600 dark:text-purple-400 shrink-0">
                  {getSkillIcon(selectedSkill.icon)}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    {language === 'en' ? selectedSkill.title : selectedSkill.titleTe}
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                    <span>{t.skills.durationLabel} {selectedSkill.duration}</span>
                    <span>·</span>
                    <span className="text-emerald-600 font-medium">Self-Reliance Track</span>
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                {language === 'en' ? selectedSkill.description : selectedSkill.descriptionTe}
              </p>

              {/* Curriculum Points */}
              <div className="space-y-4 mb-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-purple-700 dark:text-purple-300">
                  {language === 'en' ? 'Core Curriculum Modules:' : 'ప్రధాన శిక్షణా పాఠ్యాంశాలు:'}
                </h4>
                <div className="space-y-2">
                  {(language === 'en'
                    ? selectedSkill.learningPoints
                    : selectedSkill.learningPointsTe
                  ).map((pt, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Career & Tools Footer */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/80 space-y-3 text-xs">
                <div>
                  <span className="font-bold text-slate-800 dark:text-slate-200">
                    {t.skills.careerPathLabel}
                  </span>{' '}
                  <span className="text-slate-600 dark:text-slate-300">
                    {language === 'en' ? selectedSkill.potentialRoles : selectedSkill.potentialRolesTe}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <span className="font-bold text-slate-800 dark:text-slate-200 mr-1">
                    {t.skills.toolsLabel}
                  </span>
                  {selectedSkill.toolsNeeded.map((tl, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded-md bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-600"
                    >
                      {tl}
                    </span>
                  ))}
                </div>
              </div>

              {/* Close Button */}
              <div className="mt-6 flex justify-end">
                <button
                  onClick={() => setSelectedSkill(null)}
                  className="px-5 py-2.5 rounded-xl text-xs font-semibold bg-slate-900 text-white dark:bg-white dark:text-slate-900 cursor-pointer"
                >
                  {t.skills.closeModal}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
