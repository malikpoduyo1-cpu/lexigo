'use client';

import React, { useState } from 'react';
import { QuizQuestion } from '@/types/quiz.types';
import { useLanguage } from '@/context/LanguageContext';
import { PronunciationButton } from './PronunciationButton';
import { Bookmark, CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react';
import { toggleGuestBookmark } from '@/lib/guestStorage';

interface QuizCardProps {
  question: QuizQuestion;
  onAnswerSubmit: (selectedAnswer: string, isCorrect: boolean) => void;
  onNextQuestion: () => void;
  isBookmarked: boolean;
  onToggleBookmark: (wordId: string) => void;
}

export const QuizCard: React.FC<QuizCardProps> = ({
  question,
  onAnswerSubmit,
  onNextQuestion,
  isBookmarked,
  onToggleBookmark,
}) => {
  const { t } = useLanguage();
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [hasSubmitted, setHasSubmitted] = useState<boolean>(false);

  const isCorrect = selectedOption === question.correctAnswer;

  const handleSelectOption = (option: string) => {
    if (hasSubmitted) return;
    setSelectedOption(option);
  };

  const handleCheckAnswer = () => {
    if (!selectedOption || hasSubmitted) return;
    setHasSubmitted(true);
    onAnswerSubmit(selectedOption, selectedOption === question.correctAnswer);
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      
      {/* Question Header Card */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl shadow-sm border border-slate-200/80 space-y-4">
        
        {/* Meta badges: Part of speech & CEFR level */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 text-xs font-bold uppercase rounded-lg bg-skycraft-100 text-skycraft-800">
              {question.targetWord.cefr_level}
            </span>
            <span className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-slate-100 text-slate-600">
              {question.targetWord.part_of_speech}
            </span>
          </div>
          <PronunciationButton word={question.targetWord.word} />
        </div>

        {/* Prompt Instruction */}
        <div className="text-sm font-medium text-slate-500">
          {question.type === 'multiple_choice' ? t('quiz.selectMeaning') : t('quiz.fillBlank')}
        </div>

        {/* Main Target Word / Sentence */}
        <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          {question.type === 'multiple_choice' ? (
            <span>{question.prompt}</span>
          ) : (
            <span className="leading-relaxed">
              {question.sentenceWithBlank?.split('______').map((part, i, arr) => (
                <React.Fragment key={i}>
                  {part}
                  {i < arr.length - 1 && (
                    <span className="inline-block px-3 py-1 mx-1 border-b-4 border-dashed border-skycraft-500 text-skycraft-700 font-black">
                      {hasSubmitted ? question.correctAnswer : '......'}
                    </span>
                  )}
                </React.Fragment>
              ))}
            </span>
          )}
        </div>

      </div>

      {/* Answer Options Grid */}
      <div className="grid grid-cols-1 gap-3">
        {question.options.map((option, index) => {
          let optionStyles = 'border-slate-200 bg-white hover:border-slate-300 text-slate-800';

          if (selectedOption === option && !hasSubmitted) {
            optionStyles = 'border-skycraft-500 bg-skycraft-50/50 text-skycraft-900 ring-2 ring-skycraft-400';
          } else if (hasSubmitted) {
            if (option === question.correctAnswer) {
              optionStyles = 'border-emerald-500 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-500 font-bold';
            } else if (selectedOption === option && !isCorrect) {
              optionStyles = 'border-rose-400 bg-rose-50 text-rose-800 line-through';
            } else {
              optionStyles = 'border-slate-100 bg-slate-50 text-slate-400 opacity-60';
            }
          }

          return (
            <button
              key={index}
              disabled={hasSubmitted}
              onClick={() => handleSelectOption(option)}
              className={`btn-gamified text-left p-4 sm:p-5 rounded-2xl border-2 font-medium text-base sm:text-lg transition-all flex items-center justify-between ${optionStyles}`}
            >
              <span>{option}</span>
              <span className="text-xs font-bold px-2 py-1 rounded bg-black/5 text-slate-500 uppercase">
                {String.fromCharCode(65 + index)}
              </span>
            </button>
          );
        })}
      </div>

      {/* Action Button: Check Answer (Before Submit) */}
      {!hasSubmitted && (
        <div className="pt-2">
          <button
            onClick={handleCheckAnswer}
            disabled={!selectedOption}
            className={`btn-gamified w-full py-4 rounded-2xl font-bold text-lg text-white shadow-md transition-all ${
              selectedOption
                ? 'bg-lexigo-500 hover:bg-lexigo-600 shadow-lexigo-500/30'
                : 'bg-slate-300 cursor-not-allowed opacity-70'
            }`}
          >
            {t('quiz.check')}
          </button>
        </div>
      )}

      {/* Immediate Feedback Card (After Submit) */}
      {hasSubmitted && (
        <div
          className={`p-6 rounded-3xl border-2 shadow-lg space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-300 ${
            isCorrect
              ? 'bg-emerald-50/90 border-emerald-300 text-emerald-950'
              : 'bg-amber-50/90 border-amber-300 text-amber-950'
          }`}
        >
          {/* Header result message */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 font-extrabold text-lg">
              {isCorrect ? (
                <>
                  <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                  <span>{t('quiz.correct')}</span>
                </>
              ) : (
                <>
                  <AlertCircle className="w-6 h-6 text-amber-600" />
                  <span>{t('quiz.incorrect')}</span>
                </>
              )}
            </div>

            {/* Quick Bookmark Button */}
            <button
              onClick={() => onToggleBookmark(question.targetWord.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition-all ${
                isBookmarked
                  ? 'bg-amber-400 border-amber-500 text-amber-950 shadow-sm'
                  : 'bg-white/80 border-slate-300 text-slate-700 hover:bg-white'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-amber-950' : ''}`} />
              <span>{isBookmarked ? t('quiz.bookmarked') : t('quiz.bookmark')}</span>
            </button>
          </div>

          {/* Explanation context */}
          <div className="space-y-1 text-sm bg-white/60 p-4 rounded-2xl">
            <div className="font-semibold text-slate-900">
              {question.targetWord.word} — <span className="font-normal text-slate-700">{question.explanation.id}</span>
            </div>
            <div className="text-xs text-slate-500 italic">
              {question.explanation.en}
            </div>
            <div className="pt-2 text-xs text-slate-700">
              <span className="font-bold">{t('quiz.example')}</span> &ldquo;{question.targetWord.example_sentence}&rdquo;
            </div>
          </div>

          {/* Continue button */}
          <button
            onClick={onNextQuestion}
            className={`btn-gamified w-full py-4 rounded-2xl font-bold text-lg text-white shadow-md flex items-center justify-center gap-2 ${
              isCorrect
                ? 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/30'
                : 'bg-amber-600 hover:bg-amber-700 shadow-amber-600/30'
            }`}
          >
            <span>{t('quiz.continue')}</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      )}

    </div>
  );
};
