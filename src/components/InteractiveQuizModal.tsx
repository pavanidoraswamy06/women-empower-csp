import React, { useState } from 'react';
import { 
  X, 
  CheckCircle2, 
  XCircle, 
  Award, 
  HelpCircle, 
  ArrowRight, 
  RotateCcw,
  Sparkles
} from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';
import { quizQuestions } from '../data/content';

interface InteractiveQuizModalProps {
  language: Language;
  onClose: () => void;
}

export const InteractiveQuizModal: React.FC<InteractiveQuizModalProps> = ({
  language,
  onClose,
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [isQuizComplete, setIsQuizComplete] = useState(false);

  const t = translations[language];
  const question = quizQuestions[currentIdx];

  const handleSelectOption = (idx: number) => {
    if (isAnswerSubmitted) return;
    setSelectedOption(idx);
    setIsAnswerSubmitted(true);
    if (question.options[idx].isCorrect) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 < quizQuestions.length) {
      setCurrentIdx(currentIdx + 1);
      setSelectedOption(null);
      setIsAnswerSubmitted(false);
    } else {
      setIsQuizComplete(true);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setIsAnswerSubmitted(false);
    setScore(0);
    setIsQuizComplete(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
      <div className="relative w-full max-w-xl bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200 dark:border-slate-800">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {!isQuizComplete ? (
          <div>
            {/* Header / Progress */}
            <div className="flex items-center justify-between mb-4 pr-8">
              <span className="text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
                {language === 'en' ? `Question ${currentIdx + 1} of ${quizQuestions.length}` : `ప్రశ్న ${currentIdx + 1} / ${quizQuestions.length}`}
              </span>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300">
                Score: {score}
              </span>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full mb-6 overflow-hidden">
              <div
                className="bg-purple-600 h-full transition-all duration-300"
                style={{ width: `${((currentIdx + 1) / quizQuestions.length) * 100}%` }}
              />
            </div>

            {/* Question Text */}
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mb-6 leading-snug">
              {language === 'en' ? question.question : question.questionTe}
            </h3>

            {/* Options List */}
            <div className="space-y-3 mb-6">
              {question.options.map((opt, idx) => {
                let btnStyles = 'bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-700';

                if (isAnswerSubmitted) {
                  if (opt.isCorrect) {
                    btnStyles = 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-800 dark:text-emerald-200 font-semibold';
                  } else if (selectedOption === idx) {
                    btnStyles = 'bg-rose-50 dark:bg-rose-950/60 border-rose-500 text-rose-800 dark:text-rose-200';
                  } else {
                    btnStyles = 'opacity-60 bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700';
                  }
                }

                return (
                  <button
                    key={idx}
                    disabled={isAnswerSubmitted}
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm transition-all flex items-center justify-between cursor-pointer ${btnStyles}`}
                  >
                    <span>{language === 'en' ? opt.text : opt.textTe}</span>
                    {isAnswerSubmitted && opt.isCorrect && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    )}
                    {isAnswerSubmitted && selectedOption === idx && !opt.isCorrect && (
                      <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Explanation when submitted */}
            {isAnswerSubmitted && (
              <div className="p-4 rounded-xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800/60 mb-6 text-xs text-purple-900 dark:text-purple-200 space-y-1">
                <span className="font-bold">{t.quiz.explanationLabel}</span>
                <p>{language === 'en' ? question.explanation : question.explanationTe}</p>
              </div>
            )}

            {/* Next Button */}
            {isAnswerSubmitted && (
              <div className="flex justify-end">
                <button
                  onClick={handleNext}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold bg-purple-600 hover:bg-purple-700 text-white flex items-center gap-2 cursor-pointer shadow-sm"
                >
                  <span>{t.quiz.nextBtn}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        ) : (
          /* Completion Screen */
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 mx-auto flex items-center justify-center">
              <Award className="w-8 h-8" />
            </div>

            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              {t.quiz.scoreTitle}
            </h3>

            <p className="text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">
              {score} / {quizQuestions.length}
            </p>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-sm mx-auto leading-relaxed">
              {score >= 4
                ? language === 'en'
                  ? 'Outstanding knowledge! You have a firm grasp of essential financial safety, legal rights, and girl child schemes.'
                  : 'అద్భుతమైన ప్రతిభ! ఆర్థిక భద్రత, చట్టపరమైన హక్కులపై మీకు పూర్తి అవగాహన ఉంది.'
                : language === 'en'
                ? 'Great effort! Review our Financial Awareness and Women’s Rights sections to strengthen your knowledge.'
                : 'మంచి ప్రయత్నం! పూర్తి వివరాల కోసం మా ఆర్థిక మరియు చట్టాల విభాగాలను పరిశీలించండి.'}
            </p>

            <div className="pt-4 flex items-center justify-center gap-3">
              <button
                onClick={handleRestart}
                className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{t.quiz.restartBtn}</span>
              </button>
              <button
                onClick={onClose}
                className="px-5 py-2.5 rounded-xl text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-700 cursor-pointer"
              >
                {language === 'en' ? 'Close Quiz' : 'ముగించు'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
