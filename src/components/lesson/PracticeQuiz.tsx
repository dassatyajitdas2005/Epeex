import React, { useEffect, useState } from 'react';
import { CheckCircle2, HelpCircle, RotateCcw, XCircle } from 'lucide-react';
import { Button, Card, ProgressBar } from '@/components/ui/Primitives';
import { cn } from '@/lib/utils';
import type { QuizQuestion } from '@/types';

interface PracticeQuizProps {
  lessonId: string;
  userId?: string;
  questions: QuizQuestion[];
}

interface SavedQuizState {
  currentIdx: number;
  selectedOption: number | null;
  score: number;
  finished: boolean;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

function getStorageKey(lessonId: string, userId?: string): string {
  return `epeex_quiz_v1_${userId ?? 'guest'}_${lessonId}`;
}

function readSavedQuiz(key: string, questionCount: number): SavedQuizState {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) {
      return { currentIdx: 0, selectedOption: null, score: 0, finished: false };
    }
    const parsed = JSON.parse(raw) as SavedQuizState;
    const validIdx =
      typeof parsed.currentIdx === 'number' &&
      parsed.currentIdx >= 0 &&
      parsed.currentIdx < questionCount;
    return {
      currentIdx: validIdx ? parsed.currentIdx : 0,
      selectedOption: typeof parsed.selectedOption === 'number' ? parsed.selectedOption : null,
      score: typeof parsed.score === 'number' ? Math.min(parsed.score, questionCount) : 0,
      finished: Boolean(parsed.finished),
    };
  } catch {
    return { currentIdx: 0, selectedOption: null, score: 0, finished: false };
  }
}

export const PracticeQuiz: React.FC<PracticeQuizProps> = ({
  lessonId,
  userId,
  questions,
}) => {
  const storageKey = getStorageKey(lessonId, userId);

  const [quizState, setQuizState] = useState<SavedQuizState>(() =>
    readSavedQuiz(storageKey, questions.length)
  );

  // Load saved quiz state only when switching lessons or user changes (never reset on re-render/complete)
  useEffect(() => {
    setQuizState(readSavedQuiz(storageKey, questions.length));
  }, [storageKey, questions.length]);

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(quizState));
    } catch {
      // ignore storage quota failures
    }
  }, [storageKey, quizState]);

  if (!questions || questions.length === 0) return null;

  const { currentIdx, selectedOption, score, finished } = quizState;
  const currentQuestion = questions[currentIdx] ?? questions[0];
  const isAnswered = selectedOption !== null;
  const progressPct = Math.round(((currentIdx + (finished ? 1 : 0)) / questions.length) * 100);
  const scorePct = Math.round((score / questions.length) * 100);
  const incorrectCount = Math.max(0, questions.length - score);

  const handleSelect = (optIdx: number) => {
    if (isAnswered) return;
    const isRight = optIdx === currentQuestion.correctIndex;
    setQuizState((prev) => ({
      ...prev,
      selectedOption: optIdx,
      score: isRight ? prev.score + 1 : prev.score,
    }));
  };

  const handleNext = () => {
    if (currentIdx + 1 < questions.length) {
      setQuizState((prev) => ({
        ...prev,
        currentIdx: prev.currentIdx + 1,
        selectedOption: null,
      }));
    } else {
      setQuizState((prev) => ({
        ...prev,
        finished: true,
      }));
    }
  };

  const handleReset = () => {
    const fresh: SavedQuizState = {
      currentIdx: 0,
      selectedOption: null,
      score: 0,
      finished: false,
    };
    setQuizState(fresh);
  };

  return (
    <Card className="overflow-hidden border-[#E5E7EB]">
      {/* Slate Quiz Header */}
      <div className="bg-gradient-to-br from-[#1E293B] to-[#334155] px-5 py-4 text-white">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-base sm:text-lg font-extrabold">Practice Quiz</h3>
            <p className="mt-0.5 text-xs text-blue-100/90">
              {questions.length} {questions.length === 1 ? 'question' : 'questions'} — test your understanding
            </p>
          </div>
          <HelpCircle className="h-5 w-5 text-blue-200 shrink-0" />
        </div>
      </div>

      <div className="p-5 space-y-4">
        {/* Progress bar + Counter */}
        <div className="flex items-center gap-3">
          <ProgressBar value={progressPct} colorClass="bg-[#FF5A5F]" heightClass="h-1.5" />
          <span className="text-xs font-bold text-slate-600 shrink-0">
            {finished
              ? `${questions.length} / ${questions.length}`
              : `${currentIdx + 1} / ${questions.length}`}
          </span>
        </div>

        {finished ? (
          <div className="rounded-2xl border border-[#DCE6F2] bg-white p-6 text-center space-y-3">
            <h4 className="font-display text-3xl font-extrabold text-[#0F1E3E] tracking-tight">
              {score} / {questions.length} <span className="text-slate-400">·</span> {scorePct}%
            </h4>
            <p className="text-sm text-slate-600">
              {scorePct >= 80
                ? 'Excellent result. Well done.'
                : scorePct >= 50
                  ? 'Good effort! Review any missed concepts above.'
                  : 'Review the lesson summary above and retake the quiz anytime.'}
            </p>

            <div className="flex items-center justify-center gap-2.5 pt-1">
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold text-emerald-700">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {score} Correct
              </span>
              {incorrectCount > 0 && (
                <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 border border-rose-200 px-3 py-1 text-xs font-bold text-rose-700">
                  <XCircle className="h-3.5 w-3.5" />
                  {incorrectCount} Incorrect
                </span>
              )}
            </div>

            <div className="pt-2">
              <Button type="button" variant="secondary" size="sm" onClick={handleReset}>
                <RotateCcw className="h-3.5 w-3.5" />
                Retake Quiz
              </Button>
            </div>
          </div>
        ) : (
          <div className="rounded-2xl border border-[#E4ECF6] bg-white p-4 sm:p-5 space-y-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#FF5A5F]">
                Question {currentIdx + 1}
              </p>
              <h4 className="mt-1.5 font-display text-base sm:text-lg font-bold text-[#0F1E3E] leading-snug">
                {currentQuestion.question}
              </h4>
            </div>

            <div className="space-y-2.5">
              {currentQuestion.options.map((option, optIdx) => {
                const isSelected = selectedOption === optIdx;
                const isCorrect = optIdx === currentQuestion.correctIndex;

                let optionStyle =
                  'border-[#E5E7EB] bg-white hover:border-[#FF5A5F]/50 hover:bg-[#FFF1F1]/40 text-[#111827]';
                let letterStyle = 'bg-[#F1F5FA] text-slate-600 border-[#DCE6F2]';

                if (isAnswered) {
                  if (isCorrect) {
                    optionStyle = 'border-emerald-300 bg-emerald-50/70 text-emerald-950';
                    letterStyle = 'bg-emerald-600 text-white border-emerald-600';
                  } else if (isSelected) {
                    optionStyle = 'border-rose-300 bg-rose-50/70 text-rose-950';
                    letterStyle = 'bg-rose-600 text-white border-rose-600';
                  } else {
                    optionStyle = 'border-slate-200/70 bg-slate-50/60 text-slate-500';
                  }
                }

                return (
                  <button
                    key={optIdx}
                    type="button"
                    disabled={isAnswered}
                    onClick={() => handleSelect(optIdx)}
                    className={cn(
                      'w-full flex items-center gap-3 rounded-xl border p-3.5 text-left text-sm transition-colors cursor-pointer disabled:cursor-default',
                      optionStyle
                    )}
                  >
                    <span
                      className={cn(
                        'flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-xs font-bold',
                        letterStyle
                      )}
                    >
                      {OPTION_LETTERS[optIdx] ?? optIdx + 1}
                    </span>
                    <span className="flex-1 leading-snug font-medium">{option}</span>
                    {isAnswered && isCorrect && (
                      <CheckCircle2 className="h-4.5 w-4.5 text-emerald-600 shrink-0" />
                    )}
                    {isAnswered && isSelected && !isCorrect && (
                      <XCircle className="h-4.5 w-4.5 text-rose-600 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {isAnswered && (
              <div className="rounded-xl bg-[#EFF5FB] border border-[#C9DDFB] p-3.5 space-y-3">
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  <strong className="text-[#0F1E3E]">
                    {selectedOption === currentQuestion.correctIndex ? 'Correct: ' : 'Explanation: '}
                  </strong>
                  {currentQuestion.explanation}
                </p>
                <div className="flex justify-end">
                  <Button type="button" size="sm" onClick={handleNext}>
                    {currentIdx + 1 < questions.length ? 'Next Question' : 'See Score'}
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </Card>
  );
};
