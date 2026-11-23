import { useCallback, useEffect, useRef, useState } from 'react';

// ── Beta flow (12-question free exploration) ──────────────────────────────────
import { BetaView } from './components/BetaView';
import { betaQuiz } from './data/betaQuiz';
import { scoreQuiz } from './beta/contract';
import { OFFER_VERSION, sendBetaEvent } from './beta/events';
import type { EventName } from './beta/events';
import { readAttempt, readVisit, saveAttempt } from './beta/progress';
import type { Attempt } from './beta/progress';
import type { BetaScreen, InterestState } from './beta/view';

// ── Pro flow (24-question paid funnel) ────────────────────────────────────────
import { LandingView } from './components/LandingView';
import { QuizView } from './components/QuizView';
import { TeaserView } from './components/TeaserView';
import { ReportView } from './components/ReportView';
import { VietQRModal } from './components/VietQRModal';
import { QUIZ_QUESTIONS } from './data/quizData';
import { calculateQuizReport } from './utils/scoring';
import type { QuizStage } from './types/quiz';

// ── Shared helpers ────────────────────────────────────────────────────────────
const FREE_QUESTIONS = QUIZ_QUESTIONS.filter((q) => q.stage === 'free');
const PRO_QUESTIONS = QUIZ_QUESTIONS.filter((q) => q.stage === 'pro');

type ProScreen =
  | 'landing'
  | 'quiz-free'
  | 'teaser'
  | 'payment'
  | 'quiz-pro'
  | 'report';

const PRO_SAVE_KEY = 'bdut-pro:state';

interface ProSaved {
  answers: Record<number, string>;
  unlocked: boolean;
  proIndex: number;
  userName: string;
}

function readProSaved(): ProSaved {
  try {
    const raw = localStorage.getItem(PRO_SAVE_KEY);
    if (!raw) return { answers: {}, unlocked: false, proIndex: 0, userName: '' };
    return JSON.parse(raw) as ProSaved;
  } catch {
    return { answers: {}, unlocked: false, proIndex: 0, userName: '' };
  }
}

function saveProState(s: ProSaved): void {
  try { localStorage.setItem(PRO_SAVE_KEY, JSON.stringify(s)); } catch { /* ignore */ }
}

// ── Root App ──────────────────────────────────────────────────────────────────
const quiz = betaQuiz;
const isBeta = typeof window !== 'undefined' &&
  new URLSearchParams(window.location.search).get('beta') === '1';

export default function App() {
  // ── Dark mode + sound (shared across both flows) ───────────────────────────
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === 'undefined') return false;
    return document.documentElement.classList.contains('dark') ||
      window.matchMedia('(prefers-color-scheme: dark)').matches;
  });
  const [soundEnabled, setSoundEnabled] = useState(true);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);
  void setIsDark; // used by ProFlow header later; keep reference

  // ── Scroll to top on every screen change ──────────────────────────────────
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'instant' });

  if (isBeta) {
    return <BetaFlowApp scrollTop={scrollTop} />;
  }
  return <ProFlowApp isDark={isDark} soundEnabled={soundEnabled} onToggleSound={() => setSoundEnabled(p => !p)} scrollTop={scrollTop} />;
}

// ══════════════════════════════════════════════════════════════════════════════
// BETA FLOW  (?beta=1)
// ══════════════════════════════════════════════════════════════════════════════
function BetaFlowApp({ scrollTop }: { scrollTop: () => void }) {
  const [initial] = useState(() => readAttempt(quiz));
  const [visit] = useState(readVisit);
  const [attempt, setAttempt] = useState(initial.attempt);
  const [oldVersion, setOldVersion] = useState(initial.oldVersion);
  const [screen, setScreen] = useState<BetaScreen>('landing');
  const [index, setIndex] = useState(0);
  const [interestStatus, setInterestStatus] = useState<{ attemptId: string; state: InterestState } | null>(null);
  const submitted = useRef(new Set<string>());
  const interestRequests = useRef(new Set<string>());
  const shareUrl = new URL(window.location.pathname, window.location.origin);
  shareUrl.searchParams.set('beta', '1');
  shareUrl.searchParams.set('utm_source', 'result_card');
  shareUrl.searchParams.set('utm_medium', 'share');

  const track = useCallback((event: EventName, current: Attempt | null = null) => {
    const source = current?.visit ?? visit;
    const key = `${event}:${current?.id ?? source.id}`;
    if (submitted.current.has(key)) return Promise.resolve();
    const send = sendBetaEvent({
      event, sessionId: source.id, attemptId: current?.id ?? null,
      quizId: quiz.id, quizVersion: quiz.version, offerVersion: OFFER_VERSION,
      attribution: source.attribution, qa: source.qa || visit.qa,
    });
    return send.then(() => { submitted.current.add(key); });
  }, [visit]);

  const observe = useCallback((event: EventName, current: Attempt | null = null) => {
    void track(event, current).catch(() => {});
  }, [track]);

  useEffect(() => {
    if (screen === 'landing') observe('landing_view');
    if (screen === 'result' && attempt?.completed) {
      observe('quiz_start', attempt);
      observe('quiz_complete', attempt);
      observe('result_view', attempt);
    }
  }, [screen, attempt, observe]);

  useEffect(() => { scrollTop(); }, [screen, index, scrollTop]);

  const updateAttempt = (next: Attempt) => { setAttempt(next); saveAttempt(next); };

  const start = () => {
    if ((attempt || oldVersion) && !window.confirm('Bắt đầu bài mới? Tiến độ cũ trên thiết bị này sẽ được thay thế.')) return;
    const next = { id: crypto.randomUUID(), quizId: quiz.id, version: quiz.version, answers: {}, completed: false, visit };
    updateAttempt(next); setOldVersion(false); setIndex(0); setInterestStatus(null);
    setScreen('question'); observe('quiz_start', next);
  };

  const resume = () => {
    if (!attempt) return;
    if (attempt.completed) { setScreen('result'); } else {
      const firstMissing = quiz.questions.findIndex(item => !attempt.answers[item.id]);
      setIndex(firstMissing === -1 ? quiz.questions.length - 1 : firstMissing);
      setScreen('question'); observe('quiz_start', attempt);
    }
  };

  const question = quiz.questions[index];
  const selected = attempt?.answers[question.id];
  const select = (id: string) => {
    if (!attempt || !question.options.some(o => o.id === id)) return;
    updateAttempt({ ...attempt, answers: { ...attempt.answers, [question.id]: id }, completed: false });
  };

  const next = () => {
    if (!attempt || !selected) return;
    if (index < quiz.questions.length - 1) { setIndex(index + 1); }
    else if (scoreQuiz(quiz, attempt.answers)) {
      updateAttempt({ ...attempt, completed: true }); setScreen('result');
    } else {
      const firstMissing = quiz.questions.findIndex(item => !attempt.answers[item.id]);
      if (firstMissing >= 0) setIndex(firstMissing);
    }
  };

  const expressInterest = async () => {
    if (!attempt?.completed || attempt.interestSaved || interestRequests.current.has(attempt.id)) return;
    interestRequests.current.add(attempt.id);
    setInterestStatus({ attemptId: attempt.id, state: 'pending' });
    observe('offer_view', attempt);
    try {
      await track('offer_interest', attempt);
      setAttempt(cur => {
        if (!cur || cur.id !== attempt.id) return cur;
        const nx = { ...cur, interestSaved: true }; saveAttempt(nx); return nx;
      });
    } catch {
      setInterestStatus(cur => cur?.attemptId === attempt.id ? { attemptId: attempt.id, state: 'error' } : cur);
    } finally { interestRequests.current.delete(attempt.id); }
  };

  const offerVisible = useCallback(() => {
    if (attempt?.completed) observe('offer_view', attempt);
  }, [attempt, observe]);

  const result = attempt?.completed ? scoreQuiz(quiz, attempt.answers) : null;
  const interest = attempt?.interestSaved
    ? 'saved'
    : interestStatus && interestStatus.attemptId === attempt?.id ? interestStatus.state : 'idle';

  return <BetaView
    screen={screen}
    saved={attempt ? (attempt.completed ? 'result' : 'progress') : null}
    oldVersion={oldVersion} question={question} position={index + 1}
    total={quiz.questions.length} selected={selected}
    profile={result?.profile} leaders={result?.leaders ?? []}
    offerSample={quiz.offerSample} interest={interest} shareUrl={shareUrl.href}
    onStart={start} onResume={resume} onExit={() => setScreen('landing')}
    onPrevious={() => setIndex(Math.max(0, index - 1))}
    onSelect={select} onNext={next}
    onInterest={() => { void expressInterest(); }}
    onDownload={() => { if (attempt) observe('card_download', attempt); }}
    onShare={() => { if (attempt) observe('share_intent', attempt); }}
    onOfferVisible={offerVisible}
  />;
}

// ══════════════════════════════════════════════════════════════════════════════
// PRO FLOW  (default, 24-question paid funnel)
// ══════════════════════════════════════════════════════════════════════════════
interface ProFlowProps {
  isDark: boolean;
  soundEnabled: boolean;
  onToggleSound: () => void;
  scrollTop: () => void;
}

function ProFlowApp({ isDark, soundEnabled, onToggleSound, scrollTop }: ProFlowProps) {
  const [saved] = useState(readProSaved);
  const [proScreen, setProScreen] = useState<ProScreen>(() => {
    if (saved.unlocked && Object.keys(saved.answers).length >= FREE_QUESTIONS.length) {
      return saved.proIndex < PRO_QUESTIONS.length ? 'quiz-pro' : 'report';
    }
    return 'landing';
  });
  const [answers, setAnswers] = useState<Record<number, string>>(saved.answers);
  const [unlocked, setUnlocked] = useState(saved.unlocked);
  const [freeIndex, setFreeIndex] = useState(0);
  const [proIndex, setProIndex] = useState(saved.proIndex ?? 0);
  const [userName, setUserName] = useState(saved.userName ?? '');

  // Persist to localStorage whenever key state changes
  const persist = useCallback((patch: Partial<ProSaved>) => {
    const next: ProSaved = {
      answers,
      unlocked,
      proIndex,
      userName,
      ...patch,
    };
    saveProState(next);
  }, [answers, unlocked, proIndex, userName]);

  useEffect(() => { scrollTop(); }, [proScreen, scrollTop]);

  // ── Computed reports ───────────────────────────────────────────────────────
  const freeReport = (() => {
    const freeAnswered = FREE_QUESTIONS.filter(q => answers[q.id]);
    if (freeAnswered.length === 0) return null;
    const stage: QuizStage = unlocked ? 'pro' : 'free';
    return calculateQuizReport(answers, stage);
  })();

  const proReport = (() => {
    const allAnswered = QUIZ_QUESTIONS.filter(q => answers[q.id]);
    if (allAnswered.length < QUIZ_QUESTIONS.length) return null;
    return calculateQuizReport(answers, 'pro');
  })();

  // ── Free quiz navigation ───────────────────────────────────────────────────
  const handleFreeAnswer = (questionId: number, optionId: string) => {
    const next = { ...answers, [questionId]: optionId };
    setAnswers(next);
    persist({ answers: next });

    // Auto-advance after brief delay (300 ms handled in QuizView)
    const nextIdx = freeIndex + 1;
    if (nextIdx < FREE_QUESTIONS.length) {
      setFreeIndex(nextIdx);
    } else {
      // All 5 free questions answered — show teaser
      setProScreen('teaser');
    }
  };

  const handleFreePrevious = () => {
    if (freeIndex > 0) setFreeIndex(freeIndex - 1);
  };

  // ── Unlock after payment ───────────────────────────────────────────────────
  const handleSuccessUnlock = () => {
    setUnlocked(true);
    persist({ unlocked: true });
    setProIndex(0);
    setProScreen('quiz-pro');
  };

  // ── Pro quiz navigation ────────────────────────────────────────────────────
  const handleProAnswer = (questionId: number, optionId: string) => {
    const next = { ...answers, [questionId]: optionId };
    setAnswers(next);
    const nextIdx = proIndex + 1;
    persist({ answers: next, proIndex: nextIdx });

    if (nextIdx < PRO_QUESTIONS.length) {
      setProIndex(nextIdx);
    } else {
      setProScreen('report');
    }
  };

  const handleProPrevious = () => {
    if (proIndex > 0) setProIndex(proIndex - 1);
  };

  // ── Reset / restart ────────────────────────────────────────────────────────
  const handleRestart = () => {
    const fresh: ProSaved = { answers: {}, unlocked: false, proIndex: 0, userName: '' };
    saveProState(fresh);
    setAnswers({}); setUnlocked(false); setFreeIndex(0); setProIndex(0);
    setProScreen('landing');
  };

  const hasSavedProgress =
    Object.keys(answers).length > 0 && proScreen === 'landing';

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <div className={`min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors`}>
      {/* ── Minimal header ── */}
      <header className="sticky top-0 z-30 bg-white/80 dark:bg-zinc-950/80 backdrop-blur border-b border-zinc-200/70 dark:border-zinc-800/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <a
            href="/"
            className="flex items-center gap-2 text-sm font-bold text-zinc-800 dark:text-zinc-100 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors"
          >
            <span className="text-emerald-700 dark:text-emerald-400 text-base">🧭</span>
            <span>Bản Đồ Ưu Thế</span>
          </a>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
              className="min-h-[36px] min-w-[36px] rounded-lg flex items-center justify-center text-xs text-zinc-500 hover:text-zinc-800 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:text-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            >
              {soundEnabled ? '🔊' : '🔇'}
            </button>
          </div>
        </div>
      </header>

      {/* ── Screens ── */}
      <main>
        {proScreen === 'landing' && (
          <LandingView
            isDark={isDark}
            soundEnabled={soundEnabled}
            hasSavedProgress={hasSavedProgress}
            onStartQuiz={() => { setFreeIndex(0); setProScreen('quiz-free'); }}
            onResumeQuiz={() => {
              if (unlocked) {
                setProScreen(proIndex < PRO_QUESTIONS.length ? 'quiz-pro' : 'report');
              } else {
                setProScreen(freeIndex < FREE_QUESTIONS.length ? 'quiz-free' : 'teaser');
              }
            }}
          />
        )}

        {proScreen === 'quiz-free' && (
          <QuizView
            questions={FREE_QUESTIONS}
            currentIndex={freeIndex}
            stage="free"
            answers={answers}
            soundEnabled={soundEnabled}
            onToggleSound={onToggleSound}
            onSelectAnswer={handleFreeAnswer}
            onPrevious={handleFreePrevious}
            onExit={() => setProScreen('landing')}
          />
        )}

        {proScreen === 'teaser' && freeReport && (
          <TeaserView
            report={freeReport}
            isDark={isDark}
            soundEnabled={soundEnabled}
            onOpenPayment={() => setProScreen('payment')}
            onRestart={() => { setFreeIndex(0); setAnswers({}); persist({ answers: {} }); setProScreen('quiz-free'); }}
          />
        )}

        {proScreen === 'payment' && (
          <div className="flex items-center justify-center min-h-[calc(100vh-56px)]">
            <VietQRModal
              isOpen={true}
              onClose={() => setProScreen('teaser')}
              onSuccessUnlock={handleSuccessUnlock}
              soundEnabled={soundEnabled}
            />
          </div>
        )}

        {proScreen === 'quiz-pro' && (
          <QuizView
            questions={PRO_QUESTIONS}
            currentIndex={proIndex}
            stage="pro"
            answers={answers}
            soundEnabled={soundEnabled}
            onToggleSound={onToggleSound}
            onSelectAnswer={handleProAnswer}
            onPrevious={handleProPrevious}
            onExit={() => setProScreen('teaser')}
          />
        )}

        {proScreen === 'report' && proReport && (
          <ReportView
            report={proReport}
            userName={userName}
            onUserNameChange={(name) => { setUserName(name); persist({ userName: name }); }}
            isDark={isDark}
            soundEnabled={soundEnabled}
            onRestart={handleRestart}
          />
        )}

        {/* Fallback: report screen but proReport not ready yet */}
        {proScreen === 'report' && !proReport && (
          <div className="flex flex-col items-center justify-center min-h-[calc(100vh-56px)] gap-4 text-zinc-500">
            <p className="text-sm">Chưa có đủ câu trả lời để tạo báo cáo.</p>
            <button
              type="button"
              onClick={handleRestart}
              className="px-4 py-2 rounded-xl bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 transition-colors"
            >
              Về trang đầu
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
