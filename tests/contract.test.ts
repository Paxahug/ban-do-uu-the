import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dimensions, isValidQuiz, scoreQuiz, validAnswers } from '../src/beta/contract.ts';
import type { Answers, Dimension, Point, Profile, QuizVersion } from '../src/beta/contract.ts';

const profile = (title: string): Profile => ({ title, tagline: 'tagline', description: 'description', action: 'action' });
const quiz: QuizVersion = {
  id: 'fixture',
  version: '1',
  questions: dimensions.flatMap(dimension => [1, 2].map(index => ({
    id: `${dimension}-${index}`, dimension, prompt: 'Fixture',
    options: ([1, 2, 3, 4] as Point[]).map(points => ({ id: String(points), text: String(points), points })),
  }))),
  profiles: Object.fromEntries(dimensions.map(dimension => [dimension, profile(dimension)])) as Record<Dimension, Profile>,
  tiedProfile: profile('tie'),
  offerSample: { title: 'Sample', summary: 'Summary', days: [] },
};
const uniform: Answers = Object.fromEntries(quiz.questions.map(q => [q.id, '2']));

test('12 valid answers, two per dimension, produce one leader at 7/8', () => {
  assert.equal(isValidQuiz(quiz), true);
  const result = scoreQuiz(quiz, { ...uniform, 'logic-1': '4', 'logic-2': '3' });
  assert.deepEqual(result?.leaders, ['logic']);
  assert.equal(result?.scores.logic, 7);
  assert.equal(result?.scores.execution, 4);
});

test('preserve ties and recompute after edits', () => {
  const two = { ...uniform, 'logic-1': '4', 'logic-2': '3', 'execution-1': '3', 'execution-2': '4' };
  assert.deepEqual(scoreQuiz(quiz, two)?.leaders, ['logic', 'execution']);
  assert.equal(scoreQuiz(quiz, two)?.profile.title, 'tie');
  assert.deepEqual(scoreQuiz(quiz, uniform)?.leaders, [...dimensions]);
  assert.deepEqual(scoreQuiz(quiz, { ...two, 'logic-1': '1' })?.leaders, ['execution']);
});

test('reject incomplete answers, wrong ids, extra answers, and malformed configurations', () => {
  assert.equal(scoreQuiz(quiz, {}), null);
  assert.equal(scoreQuiz(quiz, { ...uniform, 'logic-1': 'bogus' }), null);
  assert.equal(scoreQuiz(quiz, { ...uniform, extra: '2' }), null);
  assert.equal(scoreQuiz({ ...quiz, questions: quiz.questions.slice(1) }, uniform), null);
  const cleaned = validAnswers(quiz, { 'logic-1': 'bogus', 'logic-2': '4', extra: '2' });
  assert.deepEqual(cleaned, { 'logic-2': '4' });
});
