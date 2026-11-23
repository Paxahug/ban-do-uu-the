import { validAnswers } from './contract';
import type { Answers, QuizVersion } from './contract';
import { attributionFrom } from './events';
import type { Attribution } from './events';

export const ATTEMPT_KEY = 'ban-do-uu-the:attempt';
const SESSION_KEY = 'ban-do-uu-the:visit';
export const uuidPattern = /^[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/i;

export interface Visit {
  id: string;
  attribution: Attribution;
  qa: boolean;
}

export interface Attempt {
  id: string;
  quizId: string;
  version: string;
  answers: Answers;
  completed: boolean;
  visit: Visit;
  interestSaved?: boolean;
}

export function readVisit(): Visit {
  const params = new URLSearchParams(window.location.search);
  const attribution = attributionFrom(params);
  const qa = params.get('qa') === '1';
  const visit: Visit = { id: crypto.randomUUID(), attribution, qa };
  try {
    const previous = JSON.parse(sessionStorage.getItem(SESSION_KEY) ?? 'null') as Visit | null;
    if (previous && uuidPattern.test(previous.id) && (!qa || previous.qa)
      && (!Object.keys(attribution).length || JSON.stringify(previous.attribution) === JSON.stringify(attribution))) {
      return previous;
    }
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(visit));
  } catch {
    // The in-memory visit also works when browser storage is unavailable.
  }
  return visit;
}

export function readAttempt(quiz: QuizVersion): { attempt: Attempt | null; oldVersion: boolean } {
  try {
    const raw = localStorage.getItem(ATTEMPT_KEY);
    if (!raw) {
      return { attempt: null, oldVersion: localStorage.getItem('ban_do_uu_the_session_v1') !== null };
    }
    const attempt = JSON.parse(raw) as Attempt | null;
    if (!attempt || attempt.quizId !== quiz.id || attempt.version !== quiz.version) {
      return { attempt: null, oldVersion: true };
    }
    if (!uuidPattern.test(attempt.id) || !uuidPattern.test(attempt.visit?.id ?? '')
      || !attempt.answers || typeof attempt.answers !== 'object') throw new Error('Invalid saved attempt');
    const answers = validAnswers(quiz, attempt.answers);
    return {
      attempt: { ...attempt, answers, completed: attempt.completed === true && Object.keys(answers).length === quiz.questions.length },
      oldVersion: false,
    };
  } catch {
    return { attempt: null, oldVersion: false };
  }
}

export function saveAttempt(attempt: Attempt): void {
  try {
    localStorage.setItem(ATTEMPT_KEY, JSON.stringify(attempt));
  } catch {
    // The current attempt remains usable in memory.
  }
}
