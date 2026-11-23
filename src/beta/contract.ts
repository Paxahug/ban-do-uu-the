export const dimensions = ['creative', 'logic', 'social', 'intrapersonal', 'execution', 'intuition'] as const;
export type Dimension = typeof dimensions[number];
export type Point = 1 | 2 | 3 | 4;

export interface Question {
  id: string;
  dimension: Dimension;
  prompt: string;
  options: readonly { id: string; text: string; points: Point }[];
}

export interface Profile {
  title: string;
  tagline: string;
  description: string;
  action: string;
}

export interface QuizVersion {
  id: string;
  version: string;
  questions: readonly Question[];
  profiles: Record<Dimension, Profile>;
  tiedProfile: Profile;
  offerSample: { title: string; summary: string; days: readonly string[] };
}

export type Answers = Record<string, string>;

export interface Result {
  scores: Record<Dimension, number>;
  leaders: Dimension[];
  profile: Profile;
}

export function isValidQuiz(quiz: QuizVersion): boolean {
  if (quiz.questions.length !== 12 || new Set(quiz.questions.map(q => q.id)).size !== 12) return false;
  return dimensions.every(dimension => quiz.questions.filter(q => q.dimension === dimension).length === 2)
    && quiz.questions.every(q => q.options.length === 4
      && new Set(q.options.map(option => option.id)).size === 4
      && [1, 2, 3, 4].every(point => q.options.some(option => option.points === point)));
}

export function validAnswers(quiz: QuizVersion, answers: Answers): Answers {
  return Object.fromEntries(quiz.questions.flatMap(question => {
    const answer = answers[question.id];
    return question.options.some(option => option.id === answer) ? [[question.id, answer]] : [];
  }));
}

export function scoreQuiz(quiz: QuizVersion, answers: Answers): Result | null {
  if (!isValidQuiz(quiz) || Object.keys(answers).length !== quiz.questions.length) return null;
  const scores = Object.fromEntries(dimensions.map(dimension => [dimension, 0])) as Record<Dimension, number>;
  for (const question of quiz.questions) {
    const option = question.options.find(option => option.id === answers[question.id]);
    if (!option) return null;
    scores[question.dimension] += option.points;
  }
  const max = Math.max(...Object.values(scores));
  const leaders = dimensions.filter(dimension => scores[dimension] === max);
  return { scores, leaders, profile: leaders.length === 1 ? quiz.profiles[leaders[0]] : quiz.tiedProfile };
}
