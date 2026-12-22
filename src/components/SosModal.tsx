import React, { useState } from 'react';
import { 
  X, 
  PhoneCall, 
  ShieldAlert, 
  Copy, 
  Check, 
  ExternalLink 
} from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';
import { helplines } from '../data/content';

interface SosModalProps {
  language: Language;
  onClose: () => void;
}

export const SosModal: React.FC<SosModalProps> = ({ language, onClose }) => {
  const [copiedNumber, setCopiedNumber] = useState<string | null>(null);
  const t = translations[language];

  const handleCopy = (num: string) => {
    navigator.clipboard.writeText(num);
    setCopiedNumber(num);
    setTimeout(() => setCopiedNumber(null), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="relative w-full max-w-xl bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 shadow-2xl border border-rose-200 dark:border-rose-900/60 max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-5">
          <div className="w-12 h-12 rounded-2xl bg-rose-100 dark:bg-rose-950/80 flex items-center justify-center text-rose-600 dark:text-rose-400 shrink-0">
            <ShieldAlert className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
              {language === 'en' ? '24/7 Toll-Free Emergency' : '24 గంటల ఉచిత అత్యవసర సహాయం'}
            </span>
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
              {language === 'en' ? 'Immediate Women Helplines' : 'మహిళా అత్యవసర హెల్ప్‌లైన్లు'}
            </h3>
          </div>
        </div>

        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
          {language === 'en'
            ? 'If you are facing domestic violence, harassment, cyber threats, or need immediate police rescue, call directly below. All numbers are free of charge.'
            : 'మీరు వేధింపులు, గృహహింస, లేదా ఆపదలో ఉంటే వెంటనే క్రింది నంబర్లకు నేరుగా కాల్ చేయండి. ఈ నంబర్లు అన్నీ ఉచితం.'}
        </p>

        {/* Numbers list */}
        <div className="space-y-3 mb-6">
          {helplines.map((item) => (
            <div
              key={item.number}
              className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 flex items-center justify-between gap-3"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-base font-extrabold text-slate-900 dark:text-white">
                    {item.number}
                  </span>
                  {item.isEmergency && (
                    <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-rose-500 text-white">
                      SOS
                    </span>
                  )}
                </div>
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-200 line-clamp-1">
                  {language === 'en' ? item.name : item.nameTe}
                </p>
                <p className="text-[11px] text-slate-400 line-clamp-1">
                  {language === 'en' ? item.service : item.serviceTe}
                </p>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  onClick={() => handleCopy(item.number)}
                  className="p-2 rounded-lg bg-white dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 text-xs transition-colors cursor-pointer"
                  title="Copy Number"
                >
                  {copiedNumber === item.number ? (
                    <Check className="w-4 h-4 text-emerald-500" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
                <a
                  href={`tel:${item.number}`}
                  className="px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold flex items-center gap-1 transition-colors shadow-sm"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>Call</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 text-[11px] text-emerald-800 dark:text-emerald-300">
          <strong>Andhra Pradesh Disha App Tip:</strong> Shake your smartphone 3 times with the Disha app installed to trigger automatic emergency dispatch to nearby police vehicles.
        </div>
      </div>
    </div>
  );
};
