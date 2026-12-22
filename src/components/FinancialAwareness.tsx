import React, { useState } from 'react';
import { 
  Wallet, 
  PieChart, 
  Building2, 
  Smartphone, 
  TrendingUp, 
  ShieldCheck, 
  AlertCircle, 
  Calculator, 
  CheckCircle2,
  DollarSign
} from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';
import { financialModules } from '../data/content';

interface FinancialAwarenessProps {
  language: Language;
}

export const FinancialAwareness: React.FC<FinancialAwarenessProps> = ({ language }) => {
  const t = translations[language];

  // Interactive Calculator State
  const [monthlySaving, setMonthlySaving] = useState<number>(1000);
  const [tenureYears, setTenureYears] = useState<number>(5);
  const [interestRate, setInterestRate] = useState<number>(8.2); // Typical SSY or Post Office RD rate

  // Compound Interest Calculation for recurring monthly deposits:
  // Maturity = P * [ ((1 + r/n)^(n*t) - 1) / (1 - (1 + r/n)^(-1/3)) ] approximation or monthly compounding:
  // A = P * [ ((1 + i)^n - 1) / i ] * (1 + i) where i = r / (12 * 100), n = tenure * 12
  const months = tenureYears * 12;
  const i = interestRate / (12 * 100);
  const maturityValue = Math.round(monthlySaving * ((Math.pow(1 + i, months) - 1) / i) * (1 + i));
  const totalInvested = monthlySaving * months;
  const estimatedInterest = Math.max(0, maturityValue - totalInvested);

  const formatRupee = (num: number) => {
    return '₹' + num.toLocaleString('en-IN');
  };

  const getModuleIcon = (iconName: string) => {
    switch (iconName) {
      case 'PieChart':
        return <PieChart className="w-5 h-5" />;
      case 'Building2':
        return <Building2 className="w-5 h-5" />;
      case 'Smartphone':
        return <Smartphone className="w-5 h-5" />;
      case 'TrendingUp':
      default:
        return <TrendingUp className="w-5 h-5" />;
    }
  };

  return (
    <section id="finance" className="py-20 relative bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-teal-100 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300 border border-teal-200 dark:border-teal-800 mb-3">
            <Wallet className="w-3.5 h-3.5" />
            <span>{t.finance.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {t.finance.title}
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300 text-sm sm:text-base">
            {t.finance.subtitle}
          </p>
        </div>

        {/* 4 Financial Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
          {financialModules.map((item) => (
            <div
              key={item.id}
              className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-teal-50 dark:bg-teal-950/60 flex items-center justify-center text-teal-600 dark:text-teal-400 shrink-0">
                    {getModuleIcon(item.icon)}
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                    {language === 'en' ? item.title : item.titleTe}
                  </h3>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {language === 'en' ? item.summary : item.summaryTe}
                </p>

                {/* Practical Steps */}
                <div className="space-y-2 pt-1">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    {language === 'en' ? 'Practical Action Points:' : 'ఆచరణాత్మక కార్యాచరణ:'}
                  </h4>
                  {(language === 'en' ? item.practicalSteps : item.practicalStepsTe).map((step, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-teal-500 shrink-0 mt-0.5" />
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tips Footer */}
              <div className="mt-5 pt-3.5 border-t border-slate-100 dark:border-slate-700/60 bg-teal-50/50 dark:bg-teal-950/20 p-3 rounded-xl text-xs text-teal-900 dark:text-teal-200">
                <span className="font-bold">
                  {language === 'en' ? 'Key Takeaway:' : 'ముఖ్య సూచన:'}
                </span>{' '}
                {language === 'en' ? item.importantTips : item.importantTipsTe}
              </div>
            </div>
          ))}
        </div>

        {/* UPI 5 Golden Safety Rules Banner */}
        <div className="mb-14 p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-slate-900 via-teal-950 to-slate-900 text-white shadow-xl border border-teal-800/40">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-teal-500/20 border border-teal-500/30 flex items-center justify-center text-teal-300">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-white">
                {t.finance.upiTipsTitle}
              </h3>
              <p className="text-xs text-teal-200/80">
                {language === 'en'
                  ? 'Crucial cyber safety checklist taught during door-to-door visits in Nellore'
                  : 'నెల్లూరు ఇంటింటి సర్వేలో మహిళలకు వివరించిన ముఖ్యమైన డిజిటల్ భద్రతా నియమాలు'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {t.finance.upiRules.map((rule, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm space-y-1.5"
              >
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-teal-500 text-slate-900 font-bold text-xs flex items-center justify-center">
                    {idx + 1}
                  </span>
                  <span className="text-xs font-semibold text-teal-300 uppercase tracking-wide">
                    {language === 'en' ? `Rule 0${idx + 1}` : `సూత్రం 0${idx + 1}`}
                  </span>
                </div>
                <p className="text-xs text-slate-200 leading-relaxed font-medium">
                  {rule}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Savings & Compound Growth Calculator */}
        <div className="rounded-3xl bg-gradient-to-b from-teal-50/60 to-emerald-50/30 dark:from-slate-800 dark:to-slate-800/60 p-6 sm:p-10 border border-teal-200/80 dark:border-teal-900/50 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-sm">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                {t.finance.calculatorTitle}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t.finance.calcDesc}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Calculator Sliders Controls */}
            <div className="lg:col-span-7 space-y-6">
              {/* Monthly Deposit Slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm font-semibold text-slate-800 dark:text-slate-200">
                  <label htmlFor="monthly-saving-slider">{t.finance.monthlySavingLabel}</label>
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold text-base">
                    {formatRupee(monthlySaving)}
                  </span>
                </div>
                <input
                  id="monthly-saving-slider"
                  type="range"
                  min="250"
                  max="15000"
                  step="250"
                  value={monthlySaving}
                  onChange={(e) => setMonthlySaving(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                />
                <div className="flex justify-between text-[11px] text-slate-400">
                  <span>₹250 (Min SSY)</span>
                  <span>₹5,000</span>
                  <span>₹15,000</span>
                </div>
              </div>

              {/* Tenure Slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm font-semibold text-slate-800 dark:text-slate-200">
                  <label htmlFor="tenure-years-slider">{t.finance.tenureLabel}</label>
                  <span className="text-teal-600 dark:text-teal-400 font-bold text-base">
                    {tenureYears} {language === 'en' ? 'Years' : 'సంవత్సరాలు'}
                  </span>
                </div>
                <input
                  id="tenure-years-slider"
                  type="range"
                  min="1"
                  max="21"
                  step="1"
                  value={tenureYears}
                  onChange={(e) => setTenureYears(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-teal-600"
                />
                <div className="flex justify-between text-[11px] text-slate-400">
                  <span>1 Year</span>
                  <span>5 Years (RD)</span>
                  <span>15-21 Years (SSY)</span>
                </div>
              </div>

              {/* Interest Rate Slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm font-semibold text-slate-800 dark:text-slate-200">
                  <label htmlFor="interest-rate-slider">{t.finance.rateLabel}</label>
                  <span className="text-purple-600 dark:text-purple-400 font-bold text-base">
                    {interestRate}% p.a.
                  </span>
                </div>
                <input
                  id="interest-rate-slider"
                  type="range"
                  min="4.0"
                  max="12.0"
                  step="0.1"
                  value={interestRate}
                  onChange={(e) => setInterestRate(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-purple-600"
                />
                <div className="flex justify-between text-[11px] text-slate-400">
                  <span>4.0% (Savings)</span>
                  <span>7.0% (Bank RD)</span>
                  <span>8.2% (Sukanya)</span>
                </div>
              </div>
            </div>

            {/* Results Display Panel */}
            <div className="lg:col-span-5 bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
              <div className="pb-3 border-b border-slate-100 dark:border-slate-800">
                <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">
                  {t.finance.investedAmount}
                </p>
                <p className="text-xl font-bold text-slate-800 dark:text-slate-200 mt-1">
                  {formatRupee(totalInvested)}
                </p>
              </div>

              <div className="pb-3 border-b border-slate-100 dark:border-slate-800">
                <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">
                  {t.finance.estInterest}
                </p>
                <p className="text-xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">
                  +{formatRupee(estimatedInterest)}
                </p>
              </div>

              <div className="pt-1">
                <p className="text-xs text-purple-700 dark:text-purple-300 uppercase tracking-wider font-bold">
                  {t.finance.maturityValue}
                </p>
                <p className="text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
                  {formatRupee(maturityValue)}
                </p>
              </div>

              <p className="text-[11px] text-slate-400 leading-tight pt-2">
                {t.finance.calcDisclaimer}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
