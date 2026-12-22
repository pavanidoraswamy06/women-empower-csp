import React from 'react';
import { 
  Sparkles, 
  MapPin, 
  Heart, 
  Building2, 
  ExternalLink,
  ShieldAlert,
  GraduationCap
} from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';

interface FooterProps {
  language: Language;
  onOpenSos: () => void;
}

export const Footer: React.FC<FooterProps> = ({ language, onOpenSos }) => {
  const t = translations[language];

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-purple-600 flex items-center justify-center text-white">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="font-extrabold text-xl text-white tracking-tight">
                Women<span className="text-emerald-400">Empower</span>
              </span>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              {t.footer.aboutDesc}
            </p>

            <div className="pt-2 text-xs text-slate-400 space-y-1.5">
              <div className="flex items-center gap-2 text-slate-300">
                <Building2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="font-semibold">S.V. College of Engineering, Nellore</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-rose-400 shrink-0" />
                <span>Balaji Nagar & Padmavati Nagar · Nellore - 524002</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              {t.footer.quickLinks}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#about" className="hover:text-emerald-400 transition-colors">
                  {t.nav.about}
                </a>
              </li>
              <li>
                <a href="#education" className="hover:text-emerald-400 transition-colors">
                  {t.nav.education}
                </a>
              </li>
              <li>
                <a href="#skills" className="hover:text-emerald-400 transition-colors">
                  {t.nav.skills}
                </a>
              </li>
              <li>
                <a href="#finance" className="hover:text-emerald-400 transition-colors">
                  {t.nav.finance}
                </a>
              </li>
              <li>
                <a href="#rights" className="hover:text-emerald-400 transition-colors">
                  {t.nav.rights}
                </a>
              </li>
              <li>
                <a href="#schemes" className="hover:text-emerald-400 transition-colors">
                  {t.nav.schemes}
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-emerald-400 transition-colors">
                  {t.nav.gallery}
                </a>
              </li>
              <li>
                <a href="#team-guide" className="font-semibold text-white hover:text-emerald-400 transition-colors">
                  {t.footer.teamLinkLabel}
                </a>
              </li>
            </ul>
          </div>

          {/* Official Government Portals */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              {t.footer.importantPortals}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a
                  href="https://wcd.nic.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-400 transition-colors inline-flex items-center gap-1.5"
                >
                  <span>Ministry of WCD (Govt of India)</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              </li>
              <li>
                <a
                  href="https://pmjdy.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-400 transition-colors inline-flex items-center gap-1.5"
                >
                  <span>PM Jan Dhan Yojana Portal</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              </li>
              <li>
                <a
                  href="https://scholarships.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-400 transition-colors inline-flex items-center gap-1.5"
                >
                  <span>National Scholarship Portal (NSP)</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              </li>
              <li>
                <a
                  href="https://navasakam.ap.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-400 transition-colors inline-flex items-center gap-1.5"
                >
                  <span>AP Navasakam Welfare Portal</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              </li>
              <li>
                <a
                  href="https://swayam.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-400 transition-colors inline-flex items-center gap-1.5"
                >
                  <span>SWAYAM Free Online Degrees</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              </li>
            </ul>
          </div>

          {/* Emergency SOS Helplines Quick Access */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              {t.footer.emergencyContact}
            </h4>
            <div className="space-y-2 text-xs">
              <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase block">Women Helpline</span>
                <span className="text-emerald-400 font-bold text-sm">181</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                <span className="text-[10px] text-slate-400 uppercase block">National Emergency</span>
                <span className="text-rose-400 font-bold text-sm">112</span>
              </div>
              <button
                onClick={onOpenSos}
                className="w-full py-2 px-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs flex items-center justify-center gap-1 cursor-pointer transition-colors shadow-sm"
              >
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>All Helplines</span>
              </button>
            </div>
          </div>
        </div>

        {/* Academic CSP Team & Project Verification */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 py-10 border-b border-slate-800">
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2 text-emerald-400">
              <GraduationCap className="w-4 h-4" />
              <h4 className="text-xs font-bold uppercase tracking-wider">
                {t.footer.teamHeading}
              </h4>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 block">
                {t.footer.guideLabel}
              </span>
              <p className="text-sm font-bold text-white">
                {t.footer.guideName}
              </p>
              <p className="text-xs text-slate-400">
                {t.footer.guideDesignation}
              </p>
            </div>

            <div className="text-xs text-slate-400">
              <span className="font-semibold text-slate-200">{t.contact.teamLabel}</span>{' '}
              <span>{t.contact.teamValue}</span>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              {t.footer.verificationHeading}
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              {t.footer.verificationText}
            </p>
            <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 text-xs space-y-1">
              <p className="font-semibold text-slate-200">
                {t.footer.educationalDisclaimerLabel}
              </p>
              <p className="text-slate-400 leading-relaxed">
                {t.footer.educationalDisclaimer}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} WomenEmpower — {t.footer.copyright}
          </p>
          <p className="text-slate-400 font-medium">
            {t.footer.guidedByFooter}
          </p>
        </div>
      </div>
    </footer>
  );
};
