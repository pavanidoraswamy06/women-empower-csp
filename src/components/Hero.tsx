import React from 'react';
import { 
  ArrowRight, 
  Sparkles, 
  Compass, 
  Images, 
  MapPin, 
  Users, 
  GraduationCap, 
  ShieldCheck, 
  Award,
  ChevronDown
} from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';

interface HeroProps {
  language: Language;
}

export const Hero: React.FC<HeroProps> = ({ language }) => {
  const t = translations[language];

  return (
    <section id="home" className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-gradient-to-b from-emerald-50/50 via-purple-50/20 to-transparent dark:from-emerald-950/20 dark:via-purple-950/10 dark:to-transparent">
      {/* Subtle background glow spheres */}
      <div className="absolute top-10 left-1/4 w-96 h-96 bg-emerald-400/10 dark:bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-40 right-10 w-96 h-96 bg-purple-500/10 dark:bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-10 left-10 w-80 h-80 bg-teal-400/10 dark:bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Heading, Description, CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Top Project Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-emerald-100/80 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>{t.hero.badge}</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
              <span>{t.hero.titlePrefix} </span>
              <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-purple-600 dark:from-emerald-400 dark:via-teal-300 dark:to-purple-400 bg-clip-text text-transparent">
                {t.hero.titleHighlight}
              </span>
            </h1>

            {/* Sub-description */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {t.hero.description}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
              <a
                href="#about"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800 shadow-md shadow-emerald-600/25 transition-all hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <span>{t.hero.exploreBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#skills"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-purple-700 dark:text-purple-300 bg-purple-50 dark:bg-purple-950/50 hover:bg-purple-100 dark:hover:bg-purple-900/60 border border-purple-200 dark:border-purple-800 transition-all hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <Compass className="w-4 h-4" />
                <span>{t.hero.discoverBtn}</span>
              </a>

              <a
                href="#gallery"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-medium text-sm text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <Images className="w-4 h-4" />
                <span>{t.hero.viewGalleryBtn}</span>
              </a>
            </div>

            {/* Quick Context Footnote */}
            <div className="pt-3 text-xs text-slate-500 dark:text-slate-400 flex items-center justify-center lg:justify-start gap-2">
              <MapPin className="w-3.5 h-3.5 text-rose-500 shrink-0" />
              <span>S.V. College of Engineering · Nellore District, Andhra Pradesh</span>
            </div>
          </div>

          {/* Right Column: Hero Visual Card showcasing actual student fieldwork */}
          <div className="lg:col-span-5">
            <div className="relative group">
              {/* Outer Gradient Border Glow */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-emerald-500 via-teal-500 to-purple-600 rounded-3xl blur-md opacity-30 group-hover:opacity-50 transition duration-500" />
              
              <div className="relative rounded-2xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xl">
                {/* Hero Primary Image */}
                <div className="relative h-72 sm:h-80 w-full overflow-hidden">
                  <img
                    src="/assets/aistudio/file_00000000344081f4945b9d2b6262f829_fdee5fd6.png"
                    alt="Women Empowerment Seminar - S.V. College of Engineering CSP"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                  
                  {/* Badge on Image */}
                  <div className="absolute top-3 left-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-3 py-1 rounded-lg text-xs font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1.5 shadow-sm">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Live Fieldwork · Nellore</span>
                  </div>

                  {/* Caption on Image */}
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <p className="text-xs font-semibold text-emerald-300 uppercase tracking-wider">
                      Interactive Awareness Session
                    </p>
                    <p className="text-sm font-bold line-clamp-1">
                      Presenting Women Empowerment & Rights at AC Nagar
                    </p>
                  </div>
                </div>

                {/* Sub-card with secondary field thumbnail & project summary */}
                <div className="p-4 sm:p-5 bg-white dark:bg-slate-900 flex items-center gap-4">
                  <img
                    src="/assets/aistudio/IMG-20260925-WA0023_b0d7f14c.jpg"
                    alt="Outdoor Digital Skills Circle"
                    className="w-16 h-16 rounded-xl object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                  />
                  <div className="text-xs space-y-1">
                    <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-semibold">
                      <Award className="w-3.5 h-3.5" />
                      <span>B.Tech Community Service Project</span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-300 font-medium line-clamp-2">
                      Practical ground-level fieldwork across rural & semi-urban clusters in Nellore district.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Strip */}
        <div className="mt-14 pt-8 border-t border-slate-200/80 dark:border-slate-800">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <div className="p-4 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 shadow-xs">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                    {t.hero.stats.womenReached}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {t.hero.stats.womenReachedSub}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 shadow-xs">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-purple-50 dark:bg-purple-950/60 flex items-center justify-center text-purple-600 dark:text-purple-400 shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                    {t.hero.stats.workshops}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {t.hero.stats.workshopsSub}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 shadow-xs">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-teal-50 dark:bg-teal-950/60 flex items-center justify-center text-teal-600 dark:text-teal-400 shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                    {t.hero.stats.schemesAwareness}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {t.hero.stats.schemesAwarenessSub}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 shadow-xs">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-rose-50 dark:bg-rose-950/60 flex items-center justify-center text-rose-600 dark:text-rose-400 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                    {t.hero.stats.fieldLocation}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {t.hero.stats.fieldLocationSub}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
