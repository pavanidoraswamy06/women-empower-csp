import React, { useState } from 'react';
import { 
  GraduationCap, 
  Search, 
  ExternalLink, 
  Laptop, 
  BookOpen, 
  Award, 
  Sparkles, 
  Quote, 
  CheckCircle,
  ArrowUpRight
} from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';
import { educationResources } from '../data/content';

interface EducationSectionProps {
  language: Language;
}

export const EducationSection: React.FC<EducationSectionProps> = ({ language }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const t = translations[language];

  const filteredResources = educationResources.filter((res) => {
    const matchesCategory =
      selectedCategory === 'all' || res.category === selectedCategory;
    const q = searchQuery.toLowerCase();
    const title = language === 'en' ? res.title.toLowerCase() : res.titleTe.toLowerCase();
    const desc = language === 'en' ? res.description.toLowerCase() : res.descriptionTe.toLowerCase();
    const matchesSearch = title.includes(q) || desc.includes(q);
    return matchesCategory && matchesSearch;
  });

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'GraduationCap':
        return <GraduationCap className="w-5 h-5" />;
      case 'Laptop':
        return <Laptop className="w-5 h-5" />;
      case 'BookOpen':
        return <BookOpen className="w-5 h-5" />;
      case 'Award':
      default:
        return <Award className="w-5 h-5" />;
    }
  };

  return (
    <section id="education" className="py-20 relative bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 mb-3">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>{t.education.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {t.education.title}
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300 text-sm sm:text-base">
            {t.education.subtitle}
          </p>
        </div>

        {/* Inspirational Banner Quote with Real Photo from Vikas High School Classroom */}
        <div className="mb-14 rounded-3xl overflow-hidden bg-gradient-to-r from-emerald-800 via-teal-800 to-slate-900 text-white shadow-xl grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 p-8 sm:p-10 space-y-4">
            <Quote className="w-8 h-8 text-emerald-300 opacity-60" />
            <blockquote className="text-lg sm:text-xl font-bold leading-relaxed text-emerald-50">
              "{t.education.quote}"
            </blockquote>
            <p className="text-xs text-emerald-200/90 leading-relaxed">
              {language === 'en'
                ? 'During our sessions in Nellore, we witnessed firsthand how adolescent school girls absorb digital skills at lightning speed when provided access to laptops and structured guidance.'
                : 'నెల్లూరులోని పాఠశాలలలో మా అనుభవం ప్రకారం, సరైన మార్గదర్శకత్వం మరియు కంప్యూటర్ సౌకర్యం కల్పిస్తే బాలికలు అద్భుతమైన ప్రతిభను కనబరుస్తున్నారు.'}
            </p>
            <div className="pt-2 flex items-center gap-2 text-xs text-white/80">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>S.V. College of Engineering Project Session · Vikas School, Nellore</span>
            </div>
          </div>
          <div className="lg:col-span-5 h-64 lg:h-full relative overflow-hidden">
            <img
              src="/assets/aistudio/IMG-20260926-WA0070_0f061d3b.jpg"
              alt="School girls digital education session"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-emerald-900/80 lg:from-slate-900 via-transparent to-transparent" />
          </div>
        </div>

        {/* Search & Category Filter Bar */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-8">
          {/* Search Box */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.education.searchPlaceholder}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          {/* Category Filter Buttons */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              {t.education.allFilter}
            </button>
            <button
              onClick={() => setSelectedCategory('scholarship')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                selectedCategory === 'scholarship'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              {t.education.higherFilter}
            </button>
            <button
              onClick={() => setSelectedCategory('digital')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                selectedCategory === 'digital'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              {t.education.digitalFilter}
            </button>
            <button
              onClick={() => setSelectedCategory('adult')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                selectedCategory === 'adult'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              {t.education.adultFilter}
            </button>
          </div>
        </div>

        {/* Resources Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredResources.map((item) => (
            <div
              key={item.id}
              className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
                      {getIcon(item.icon)}
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                        {language === 'en' ? item.title : item.titleTe}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        <span className="font-medium text-emerald-600 dark:text-emerald-400">
                          {language === 'en' ? 'Target' : 'లక్ష్యం'}:
                        </span>{' '}
                        {language === 'en' ? item.targetGroup : item.targetGroupTe}
                      </p>
                    </div>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {language === 'en' ? item.description : item.descriptionTe}
                </p>

                {/* Key Benefits */}
                <div className="space-y-1.5 pt-1">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    {language === 'en' ? 'Key Features & Benefits:' : 'ప్రధాన ప్రయోజనాలు:'}
                  </p>
                  {(language === 'en' ? item.keyBenefits : item.keyBenefitsTe).map((b, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Official Link Button */}
              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between">
                <span className="text-[11px] text-slate-400">
                  {language === 'en' ? 'Verified Official Resource' : 'అధికారిక విద్యా పోర్టల్'}
                </span>
                <a
                  href={item.linkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 transition-colors"
                >
                  <span>{language === 'en' ? item.linkText : item.linkTextTe}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
