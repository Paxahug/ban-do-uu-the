import { useEffect, useMemo, useState } from 'react';
import { Moon, Sun, Volume2, VolumeX } from 'lucide-react';
import { QUIZ_QUESTIONS } from './data/quizData';
import { calculateQuizReport } from './utils/scoring';
import { playSoftClickSound, playSuccessChime } from './utils/sound';
import { LandingView } from './components/LandingView';
import { QuizView } from './components/QuizView';
import { TeaserView } from './components/TeaserView';
import { ReportView } from './components/ReportView';
import { VietQRModal } from './components/VietQRModal';

type AppScreen = 'landing' | 'quiz_free' | 'teaser' | 'quiz_pro' | 'report';

const STORAGE_KEY = 'ban_do_uu_the_session_v1';

interface SavedSession {
  answers: Record<number, string>;
  isProUnlocked: boolean;
  userName: string;
}

function loadSavedSession(): SavedSession | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SavedSession;
    if (parsed && typeof parsed.answers === 'object') {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export default function App() {
  const initialSession = useMemo(() => loadSavedSession(), []);

  const [screen, setScreen] = useState<AppScreen>('landing');
  const [answers, setAnswers] = useState<Record<number, string>>(
    () => initialSession?.answers ?? {}
  );
  const [isProUnlocked, setIsProUnlocked] = useState<boolean>(
    () => initialSession?.isProUnlocked ?? false
  );
  const [userName, setUserName] = useState<string>(
    () => initialSession?.userName ?? ''
  );
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [isDark, setIsDark] = useState<boolean>(false);

  const freeQuestions = useMemo(
    () => QUIZ_QUESTIONS.filter((q) => q.stage === 'free'),
    []
  );
  const proQuestions = useMemo(
    () => QUIZ_QUESTIONS.filter((q) => q.stage === 'pro'),
    []
  );

  // Sync Tailwind v4 dark class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  // Persist user progress cleanly
  useEffect(() => {
    try {
      const payload: SavedSession = {
        answers,
        isProUnlocked,
        userName,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota issues
    }
  }, [answers, isProUnlocked, userName]);

  // Scroll smoothly to top when switching screens
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [screen]);

  const answeredCount = Object.keys(answers).length;
  const hasSavedProgress = answeredCount > 0;

  const teaserReport = useMemo(
    () => calculateQuizReport(answers, 'free'),
    [answers]
  );
  const fullReport = useMemo(
    () => calculateQuizReport(answers, 'pro'),
    [answers]
  );

  const handleStartFresh = () => {
    setAnswers({});
    setIsProUnlocked(false);
    setCurrentIndex(0);
    setScreen('quiz_free');
  };

  const handleResumeProgress = () => {
    if (isProUnlocked && answeredCount >= 24) {
      setScreen('report');
      return;
    }
    if (isProUnlocked) {
      const nextProIdx = proQuestions.findIndex((q) => !answers[q.id]);
      setCurrentIndex(nextProIdx === -1 ? 0 : nextProIdx);
      setScreen('quiz_pro');
      return;
    }
    if (answeredCount >= 5) {
      setScreen('teaser');
      return;
    }
    const nextFreeIdx = freeQuestions.findIndex((q) => !answers[q.id]);
    setCurrentIndex(nextFreeIdx === -1 ? 0 : nextFreeIdx);
    setScreen('quiz_free');
  };

  const handleSelectFreeAnswer = (questionId: number, optionId: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionId }));

    if (currentIndex + 1 < freeQuestions.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      playSuccessChime(soundEnabled);
      if (isProUnlocked) {
        setCurrentIndex(0);
        setScreen('quiz_pro');
      } else {
        setScreen('teaser');
      }
    }
  };

  const handleSelectProAnswer = (questionId: number, optionId: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionId }));

    if (currentIndex + 1 < proQuestions.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      playSuccessChime(soundEnabled);
      setScreen('report');
    }
  };

  const handlePreviousQuestion = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    } else if (screen === 'quiz_pro') {
      setCurrentIndex(freeQuestions.length - 1);
      setScreen('quiz_free');
    }
  };

  const handleUnlockProSuccess = () => {
    setIsProUnlocked(true);
    setIsPaymentModalOpen(false);
    setCurrentIndex(0);
    setScreen('quiz_pro');
  };

  const handleNavClick = (sectionId: string) => {
    playSoftClickSound(soundEnabled);
    if (screen !== 'landing') {
      setScreen('landing');
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-zinc-50 text-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 transition-colors duration-200">
      {/* Strict 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-30 h-14 bg-zinc-50/90 dark:bg-zinc-950/90 backdrop-blur-md border-b border-zinc-200/80 dark:border-zinc-800/80">
        <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => {
              playSoftClickSound(soundEnabled);
              setScreen('landing');
            }}
            className="text-base sm:text-lg font-extrabold tracking-tight text-zinc-800 dark:text-zinc-100 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 rounded-md"
          >
            Bản Đồ Ưu Thế
          </button>

          {/* Zone 2: 4 Clean Single-Line Nav Links */}
          <nav
            aria-label="Điều hướng chính"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600 dark:text-zinc-400"
          >
            <button
              type="button"
              onClick={() => handleNavClick('co-che')}
              className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors whitespace-nowrap shrink-0"
            >
              Cơ chế 6 chiều
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('lo-trinh')}
              className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors whitespace-nowrap shrink-0"
            >
              Lộ trình test
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('mo-rong')}
              className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors whitespace-nowrap shrink-0"
            >
              Chủ đề khác
            </button>
            <button
              type="button"
              onClick={() => {
                playSoftClickSound(soundEnabled);
                if (isProUnlocked && answeredCount >= 24) {
                  setScreen('report');
                } else if (answeredCount >= 5) {
                  setScreen('teaser');
                } else {
                  handleStartFresh();
                }
              }}
              className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors whitespace-nowrap shrink-0"
            >
              Kết quả của tôi
            </button>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center shrink-0">
            {screen === 'landing' ? (
              <button
                type="button"
                onClick={() => {
                  playSoftClickSound(soundEnabled);
                  handleStartFresh();
                }}
                className="min-h-[40px] px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                Bắt đầu miễn phí
              </button>
            ) : screen === 'teaser' ? (
              <button
                type="button"
                onClick={() => {
                  playSoftClickSound(soundEnabled);
                  setIsPaymentModalOpen(true);
                }}
                className="min-h-[40px] px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                Mở khóa 19.000đ
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  playSoftClickSound(soundEnabled);
                  setScreen('landing');
                }}
                className="min-h-[40px] px-4 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-200 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0"
              >
                Về trang chủ
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Stage */}
      <main className="flex-1">
        {screen === 'landing' && (
          <LandingView
            isDark={isDark}
            soundEnabled={soundEnabled}
            hasSavedProgress={hasSavedProgress}
            onStartQuiz={handleStartFresh}
            onResumeQuiz={handleResumeProgress}
          />
        )}

        {screen === 'quiz_free' && (
          <QuizView
            questions={freeQuestions}
            currentIndex={currentIndex}
            stage="free"
            answers={answers}
            soundEnabled={soundEnabled}
            onToggleSound={() => setSoundEnabled((prev) => !prev)}
            onSelectAnswer={handleSelectFreeAnswer}
            onPrevious={handlePreviousQuestion}
            onExit={() => setScreen('landing')}
          />
        )}

        {screen === 'teaser' && (
          <TeaserView
            report={teaserReport}
            isDark={isDark}
            soundEnabled={soundEnabled}
            onOpenPayment={() => setIsPaymentModalOpen(true)}
            onRestart={handleStartFresh}
          />
        )}

        {screen === 'quiz_pro' && (
          <QuizView
            questions={proQuestions}
            currentIndex={currentIndex}
            stage="pro"
            answers={answers}
            soundEnabled={soundEnabled}
            onToggleSound={() => setSoundEnabled((prev) => !prev)}
            onSelectAnswer={handleSelectProAnswer}
            onPrevious={handlePreviousQuestion}
            onExit={() => setScreen('landing')}
          />
        )}

        {screen === 'report' && (
          <ReportView
            report={fullReport}
            userName={userName}
            onUserNameChange={setUserName}
            isDark={isDark}
            soundEnabled={soundEnabled}
            onRestart={handleStartFresh}
          />
        )}
      </main>

      {/* Quiet Footer with Theme & Audio Controls */}
      <footer className="border-t border-zinc-200/80 dark:border-zinc-800/80 mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 dark:text-zinc-400">
          <p className="text-center sm:text-left">
            Bản Đồ Ưu Thế · Bài trắc nghiệm định hướng phi chẩn đoán dựa trên thuyết đa trí thông minh.
          </p>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSoundEnabled((prev) => !prev)}
              className="min-h-[38px] px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-600 dark:text-zinc-300 inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
            >
              {soundEnabled ? (
                <>
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Âm thanh: Bật</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-3.5 h-3.5" />
                  <span>Âm thanh: Tắt</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                playSoftClickSound(soundEnabled);
                setIsDark((prev) => !prev);
              }}
              className="min-h-[38px] px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-600 dark:text-zinc-300 inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
            >
              {isDark ? (
                <>
                  <Sun className="w-3.5 h-3.5" />
                  <span>Giao diện Sáng</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5" />
                  <span>Giao diện Tối</span>
                </>
              )}
            </button>
          </div>
        </div>
      </footer>

      {/* VietQR Checkout Modal */}
      <VietQRModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        onSuccessUnlock={handleUnlockProSuccess}
        soundEnabled={soundEnabled}
      />
    </div>
  );
}
