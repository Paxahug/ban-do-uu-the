import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calculateQuizReport, generateOrderCode, buildVietQRDemoPayload } from '../src/utils/scoring.ts';
import { QUIZ_QUESTIONS } from '../src/data/quizData.ts';

test('calculateQuizReport scores 5 free questions correctly', () => {
  const freeQuestions = QUIZ_QUESTIONS.filter(q => q.stage === 'free');
  assert.equal(freeQuestions.length, 5);

  const answers: Record<number, string> = {};
  freeQuestions.forEach(q => {
    answers[q.id] = q.options[0].id;
  });

  const report = calculateQuizReport(answers, 'free');
  assert.equal(report.stageCompleted, 'free');
  assert.equal(report.answeredCount, 5);
  assert.equal(report.dimensions.length, 6);
  assert.ok(report.primary);
  assert.ok(report.secondary);
  assert.ok(report.archetype);
  assert.ok(report.topSideHustles.length > 0);
});

test('calculateQuizReport scores 24 full questions and produces valid top 3 side hustles', () => {
  assert.equal(QUIZ_QUESTIONS.length, 24);

  const answers: Record<number, string> = {};
  QUIZ_QUESTIONS.forEach(q => {
    answers[q.id] = q.options[0].id;
  });

  const report = calculateQuizReport(answers, 'pro');
  assert.equal(report.stageCompleted, 'pro');
  assert.equal(report.answeredCount, 24);
  assert.equal(report.dimensions.length, 6);
  assert.equal(report.topSideHustles.length, 3);
  assert.ok(report.hybridTitle);
  assert.ok(report.blindSpot);
  assert.ok(report.secondBlindSpot);
});

test('VietQR order code and demo payload generation', () => {
  const code = generateOrderCode();
  assert.match(code, /^BDUT\d{4}$/);
  const payload = buildVietQRDemoPayload(code);
  assert.ok(payload.includes(code));
  assert.ok(payload.startsWith('000201010212'));
});
