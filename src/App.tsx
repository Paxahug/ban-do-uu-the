import { useCallback, useEffect, useRef, useState } from 'react';
import { BetaView } from './components/BetaView';
import { betaQuiz } from './data/betaQuiz';
import { scoreQuiz } from './beta/contract';
import { OFFER_VERSION, sendBetaEvent } from './beta/events';
import type { EventName } from './beta/events';
import { readAttempt, readVisit, saveAttempt } from './beta/progress';
import type { Attempt } from './beta/progress';
import type { BetaScreen, InterestState } from './beta/view';

const quiz = betaQuiz;

export default function App() {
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
  shareUrl.searchParams.set('utm_source', 'result_card');
  shareUrl.searchParams.set('utm_medium', 'share');

  const track = useCallback((event: EventName, current: Attempt | null = null) => {
    const source = current?.visit ?? visit;
    const key = `${event}:${current?.id ?? source.id}`;
    if (submitted.current.has(key)) return Promise.resolve();
    const send = sendBetaEvent({
      event,
      sessionId: source.id,
      attemptId: current?.id ?? null,
      quizId: quiz.id,
      quizVersion: quiz.version,
      offerVersion: OFFER_VERSION,
      attribution: source.attribution,
      qa: source.qa || visit.qa,
    });
    return send.then(() => { submitted.current.add(key); });
  }, [visit]);

  const observe = useCallback((event: EventName, current: Attempt | null = null) => {
    void track(event, current).catch(() => {
      // Retry lifecycle events when the user next enters the same screen.
    });
  }, [track]);

  useEffect(() => {
    if (screen === 'landing') observe('landing_view');
    if (screen === 'result' && attempt?.completed) {
      observe('quiz_start', attempt);
      observe('quiz_complete', attempt);
      observe('result_view', attempt);
    }
  }, [screen, attempt, observe]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [screen, index]);

  const updateAttempt = (next: Attempt) => {
    setAttempt(next);
    saveAttempt(next);
  };

  const start = () => {
    if ((attempt || oldVersion) && !window.confirm('Bắt đầu bài mới? Tiến độ cũ trên thiết bị này sẽ được thay thế.')) return;
    const next = { id: crypto.randomUUID(), quizId: quiz.id, version: quiz.version, answers: {}, completed: false, visit };
    updateAttempt(next);
    setOldVersion(false);
    setIndex(0);
    setInterestStatus(null);
    setScreen('question');
    observe('quiz_start', next);
  };

  const resume = () => {
    if (!attempt) return;
    if (attempt.completed) {
      setScreen('result');
    } else {
      const firstMissing = quiz.questions.findIndex(item => !attempt.answers[item.id]);
      setIndex(firstMissing === -1 ? quiz.questions.length - 1 : firstMissing);
      setScreen('question');
      observe('quiz_start', attempt);
    }
  };

  const question = quiz.questions[index];
  const selected = attempt?.answers[question.id];
  const select = (id: string) => {
    if (!attempt || !question.options.some(option => option.id === id)) return;
    updateAttempt({ ...attempt, answers: { ...attempt.answers, [question.id]: id }, completed: false });
  };

  const next = () => {
    if (!attempt || !selected) return;
    if (index < quiz.questions.length - 1) {
      setIndex(index + 1);
    } else if (scoreQuiz(quiz, attempt.answers)) {
      updateAttempt({ ...attempt, completed: true });
      setScreen('result');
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
      setAttempt(current => {
        if (!current || current.id !== attempt.id) return current;
        const next = { ...current, interestSaved: true };
        saveAttempt(next);
        return next;
      });
    } catch {
      setInterestStatus(current => current?.attemptId === attempt.id ? { attemptId: attempt.id, state: 'error' } : current);
    } finally {
      interestRequests.current.delete(attempt.id);
    }
  };

  const offerVisible = useCallback(() => {
    if (attempt?.completed) observe('offer_view', attempt);
  }, [attempt, observe]);

  const result = attempt?.completed ? scoreQuiz(quiz, attempt.answers) : null;
  const interest = attempt?.interestSaved
    ? 'saved'
    : interestStatus && interestStatus.attemptId === attempt?.id ? interestStatus.state : 'idle';
  const labels = { creative: 'Sáng tạo', logic: 'Hệ thống', social: 'Kết nối', intrapersonal: 'Tự quan sát', execution: 'Thực thi', intuition: 'Chiến lược' };

  return <BetaView
    screen={screen}
    saved={attempt ? (attempt.completed ? 'result' : 'progress') : null}
    oldVersion={oldVersion}
    question={question}
    position={index + 1}
    total={quiz.questions.length}
    selected={selected}
    profile={result?.profile}
    leaders={result?.leaders.map(dimension => labels[dimension]) ?? []}
    offerSample={quiz.offerSample}
    interest={interest}
    shareUrl={shareUrl.href}
    onStart={start}
    onResume={resume}
    onExit={() => setScreen('landing')}
    onPrevious={() => setIndex(Math.max(0, index - 1))}
    onSelect={select}
    onNext={next}
    onInterest={() => { void expressInterest(); }}
    onDownload={() => { if (attempt) observe('card_download', attempt); }}
    onShare={() => { if (attempt) observe('share_intent', attempt); }}
    onOfferVisible={offerVisible}
  />;
}
