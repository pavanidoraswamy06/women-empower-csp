import React, { useState } from 'react';
import { 
  ShieldCheck, 
  PhoneCall, 
  Copy, 
  Check, 
  Scale, 
  Briefcase, 
  AlertCircle, 
  CheckCircle2, 
  ExternalLink,
  ShieldAlert
} from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';
import { legalRights, helplines } from '../data/content';

interface WomensRightsProps {
  language: Language;
}

export const WomensRights: React.FC<WomensRightsProps> = ({ language }) => {
  const [copiedNumber, setCopiedNumber] = useState<string | null>(null);
  const t = translations[language];

  const handleCopy = (number: string) => {
    navigator.clipboard.writeText(number);
    setCopiedNumber(number);
    setTimeout(() => {
      setCopiedNumber(null);
    }, 2500);
  };

  const getRightIcon = (iconName: string) => {
    switch (iconName) {
      case 'Briefcase':
        return <Briefcase className="w-5 h-5" />;
      case 'AlertCircle':
        return <AlertCircle className="w-5 h-5" />;
      case 'Scale':
        return <Scale className="w-5 h-5" />;
      case 'PhoneCall':
        return <PhoneCall className="w-5 h-5" />;
      case 'ShieldCheck':
      default:
        return <ShieldCheck className="w-5 h-5" />;
    }
  };

  return (
    <section id="rights" className="py-20 relative bg-slate-50/60 dark:bg-slate-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-100 dark:bg-rose-950/60 text-rose-800 dark:text-rose-300 border border-rose-200 dark:border-rose-800 mb-3">
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>{t.rights.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {t.rights.title}
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300 text-sm sm:text-base">
            {t.rights.subtitle}
          </p>
        </div>

        {/* 24/7 Verified Emergency Helplines Showcase */}
        <div className="mb-16 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-rose-900 via-rose-950 to-slate-900 text-white shadow-xl border border-rose-800/40">
          <div className="max-w-2xl mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30 mb-2">
              <span className="w-2 h-2 rounded-full bg-rose-400 animate-pulse" />
              <span>{language === 'en' ? 'Verified Government Emergency Lines' : 'ధ్రువీకరించిన ప్రభుత్వ అత్యవసర లైన్లు'}</span>
            </div>
            <h3 className="text-2xl font-extrabold text-white">
              {t.rights.helplineCenterTitle}
            </h3>
            <p className="text-xs sm:text-sm text-rose-200/90 mt-1">
              {t.rights.helplineDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {helplines.map((line) => (
              <div
                key={line.number}
                className="p-4 rounded-2xl bg-white/10 hover:bg-white/15 backdrop-blur-md border border-white/10 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-rose-300">
                      {line.available}
                    </span>
                    {line.isEmergency && (
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-rose-500 text-white">
                        SOS
                      </span>
                    )}
                  </div>
                  <h4 className="text-sm font-bold text-white mb-1">
                    {language === 'en' ? line.name : line.nameTe}
                  </h4>
                  <p className="text-xs text-rose-100/80 line-clamp-2 mb-4 leading-relaxed">
                    {language === 'en' ? line.service : line.serviceTe}
                  </p>
                </div>

                <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-2">
                  <div className="text-xl font-extrabold text-white tracking-wider">
                    {line.number}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => handleCopy(line.number)}
                      className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs transition-colors flex items-center gap-1 cursor-pointer"
                      title={t.rights.copyNumber}
                    >
                      {copiedNumber === line.number ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-[10px] text-emerald-300">Copied</span>
                        </>
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                    <a
                      href={`tel:${line.number}`}
                      className="px-3 py-1.5 rounded-lg bg-rose-500 hover:bg-rose-600 text-white text-xs font-bold flex items-center gap-1 transition-colors shadow-sm"
                    >
                      <PhoneCall className="w-3 h-3" />
                      <span>{t.rights.dialNow}</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Legal Acts & Constitutional Protections Cards */}
        <div className="mb-6">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
            {t.rights.actsTitle}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {legalRights.map((act) => (
              <div
                key={act.id}
                className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-rose-50 dark:bg-rose-950/60 flex items-center justify-center text-rose-600 dark:text-rose-400 shrink-0">
                      {getRightIcon(act.icon)}
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                        {language === 'en' ? act.title : act.titleTe}
                      </h4>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                        {language === 'en' ? act.actName : act.actNameTe}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                    {language === 'en' ? act.description : act.descriptionTe}
                  </p>

                  {/* Scope list */}
                  <div className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-700/60">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      {language === 'en' ? 'Statutory Protections:' : 'చట్టపరమైన రక్షణలు:'}
                    </p>
                    {(language === 'en' ? act.protectionScope : act.protectionScopeTe).map((sc, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5" />
                        <span>{sc}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Helpline tag */}
                <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-xs">
                  <span className="text-slate-400">
                    {language === 'en' ? 'Emergency / Portal:' : 'సహాయ పోర్టల్:'}
                  </span>
                  <span className="font-semibold text-rose-600 dark:text-rose-400">
                    {act.helpline}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
