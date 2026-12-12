import React, { useEffect, useState } from 'react';
import { CheckCircle2, HelpCircle, RotateCcw, XCircle } from 'lucide-react';
import { Button, Card, ProgressBar } from '@/components/ui/Primitives';
import { cn } from '@/lib/utils';
import type { QuizQuestion } from '@/types';

interface PracticeQuizProps {
  questions: QuizQuestion[];
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export const PracticeQuiz: React.FC<PracticeQuizProps> = ({ questions }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  // Reset quiz whenever the user navigates to a different lesson's questions
  useEffect(() => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
  }, [questions]);

  if (!questions || questions.length === 0) return null;

  const currentQuestion = questions[currentIdx];
  const isAnswered = selectedOption !== null;
  const progressPct = Math.round(((currentIdx + (finished ? 1 : 0)) / questions.length) * 100);

  const handleSelect = (optIdx: number) => {
    if (isAnswered) return;
    setSelectedOption(optIdx);
    if (optIdx === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setFinished(true);
    }
  };

  const handleReset = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
  };

  return (
    <Card className="overflow-hidden border-[#DCE6F2]">
      {/* Dark Navy Quiz Header */}
      <div className="bg-gradient-to-br from-[#0C1D4A] to-[#173578] px-5 py-4 text-white">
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
          <ProgressBar value={progressPct} colorClass="bg-[#1D6CE0]" heightClass="h-1.5" />
          <span className="text-xs font-bold text-slate-600 shrink-0">
            {finished ? `${questions.length} / ${questions.length}` : `${currentIdx + 1} / ${questions.length}`}
          </span>
        </div>

        {finished ? (
          <div className="rounded-2xl border border-[#DCE6F2] bg-[#F7FAFE] p-5 text-center space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-[#1D6CE0]">
              Quiz Completed
            </p>
            <h4 className="font-display text-2xl font-extrabold text-[#0F1E3E]">
              You scored {score} / {questions.length}
            </h4>
            <p className="text-sm text-slate-600">
              {score === questions.length
                ? 'Great job! You mastered the core concepts of this lesson.'
                : 'Review the lesson summary above and try again anytime to lock in every concept.'}
            </p>
            <Button type="button" variant="secondary" size="sm" onClick={handleReset}>
              <RotateCcw className="h-3.5 w-3.5" />
              Retake Quiz
            </Button>
          </div>
        ) : (
          <div className="rounded-2xl border border-[#E4ECF6] bg-white p-4 sm:p-5 space-y-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#1D6CE0]">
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
                  'border-[#DCE6F2] bg-white hover:border-[#9CC2F6] hover:bg-[#F7FAFE] text-[#0F1E3E]';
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
