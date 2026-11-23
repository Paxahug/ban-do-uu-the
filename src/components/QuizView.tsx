import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, Check, Volume2, VolumeX } from 'lucide-react';
import { QuizQuestion, QuizStage } from '../types/quiz';
import {
  playOptionSelectSound,
  playSoftClickSound,
  triggerHaptic,
} from '../utils/sound';

interface QuizViewProps {
  questions: QuizQuestion[];
  currentIndex: number;
  stage: QuizStage;
  answers: Record<number, string>;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onSelectAnswer: (questionId: number, optionId: string) => void;
  onPrevious: () => void;
  onExit: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export function QuizView({
  questions,
  currentIndex,
  stage,
  answers,
  soundEnabled,
  onToggleSound,
  onSelectAnswer,
  onPrevious,
  onExit,
}: QuizViewProps) {
  const [pendingOptionId, setPendingOptionId] = useState<string | null>(null);
  const question = questions[currentIndex];
  const totalInFlow = stage === 'free' ? 5 : 24;
  const displayNumber = question ? question.id : currentIndex + 1;
  const progressPercent = Math.round((displayNumber / totalInFlow) * 100);

  const selectedOptionId = pendingOptionId ?? (question ? answers[question.id] : undefined);

  useEffect(() => {
    setPendingOptionId(null);
  }, [currentIndex, question?.id]);

  const handleChoose = (optionId: string) => {
    if (!question || pendingOptionId) return;
    setPendingOptionId(optionId);
    playOptionSelectSound(soundEnabled);
    triggerHaptic(14);

    window.setTimeout(() => {
      onSelectAnswer(question.id, optionId);
    }, 300);
  };

  // Keyboard shortcuts (1-4 to pick option, Backspace to go back)
  useEffect(() => {
    if (!question) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      const keyIndex = ['1', '2', '3', '4'].indexOf(e.key);
      if (keyIndex !== -1 && question.options[keyIndex]) {
        e.preventDefault();
        handleChoose(question.options[keyIndex].id);
      } else if (e.key === 'Backspace' && currentIndex > 0) {
        e.preventDefault();
        onPrevious();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  if (!question) return null;

  return (
    <div className="w-full max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
      {/* Quiz Utility Bar */}
      <div className="flex items-center justify-between gap-4 mb-6">
        <button
          type="button"
          onClick={() => {
            playSoftClickSound(soundEnabled);
            if (currentIndex === 0 && stage === 'free') {
              onExit();
            } else {
              onPrevious();
            }
          }}
          className="min-h-[44px] px-3 -ml-3 rounded-xl text-sm font-medium text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:text-zinc-100 dark:hover:bg-zinc-800/80 transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{currentIndex === 0 && stage === 'free' ? 'Về trang đầu' : 'Câu trước'}</span>
        </button>

        <div className="flex items-center gap-3 text-xs text-zinc-500 dark:text-zinc-400">
          <span className="hidden sm:inline">
            {stage === 'free' ? 'Chặng 1 · Trải nghiệm miễn phí' : 'Chặng 2 · Bản chuyên sâu Pro'}
          </span>
          <span className="hidden sm:inline" aria-hidden="true">
            ·
          </span>
          <span className="font-mono font-semibold text-zinc-800 dark:text-zinc-200 tabular-nums">
            Câu {displayNumber}/{totalInFlow}
          </span>
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Tắt âm thanh phản hồi' : 'Bật âm thanh phản hồi'}
            className="min-h-[40px] min-w-[40px] rounded-xl flex items-center justify-center text-zinc-500 hover:text-zinc-800 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:text-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4" />
            ) : (
              <VolumeX className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* Smooth Progress Bar */}
      <div className="mb-8 sm:mb-10">
        <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400 mb-2">
          <span>{question.context}</span>
          <span className="font-mono tabular-nums">{progressPercent}%</span>
        </div>
        <div className="h-2 w-full bg-zinc-200/80 dark:bg-zinc-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-emerald-600 dark:bg-emerald-500 rounded-full transition-all duration-300 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Animated Question Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={question.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-6"
        >
          <h1 className="text-xl sm:text-2xl md:text-[26px] font-bold tracking-tight text-zinc-800 dark:text-zinc-100 leading-snug">
            {question.question}
          </h1>

          <div className="space-y-3" role="radiogroup" aria-label={question.question}>
            {question.options.map((option, idx) => {
              const isSelected = selectedOptionId === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => handleChoose(option.id)}
                  className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all duration-150 flex items-start gap-4 min-h-[64px] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${
                    isSelected
                      ? 'bg-emerald-50/90 border-emerald-600 dark:bg-emerald-950/50 dark:border-emerald-500 shadow-sm'
                      : 'bg-white border-zinc-200/90 hover:border-zinc-300 hover:bg-zinc-50/80 dark:bg-zinc-900 dark:border-zinc-800 dark:hover:border-zinc-700 dark:hover:bg-zinc-800/60'
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-lg text-xs font-mono font-semibold flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                      isSelected
                        ? 'bg-emerald-700 text-white dark:bg-emerald-500 dark:text-zinc-950'
                        : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300'
                    }`}
                  >
                    {isSelected ? <Check className="w-4 h-4" /> : OPTION_LETTERS[idx]}
                  </span>
                  <span
                    className={`text-[15px] sm:text-base leading-relaxed ${
                      isSelected
                        ? 'font-medium text-emerald-950 dark:text-emerald-100'
                        : 'text-zinc-700 dark:text-zinc-200'
                    }`}
                  >
                    {option.text}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Quiet Helper Footer */}
      <p className="mt-8 text-xs text-zinc-400 dark:text-zinc-500 text-center">
        Chọn phản xạ gần giống bạn ngoài đời thật nhất · Tự động chuyển câu sau khi chọn
      </p>
    </div>
  );
}
