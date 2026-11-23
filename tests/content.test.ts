import { test } from 'node:test';
import assert from 'node:assert/strict';
import { betaQuiz } from '../src/data/betaQuiz.ts';
import { dimensions, isValidQuiz, scoreQuiz } from '../src/beta/contract.ts';

const answersFor = (keys: string) => Object.fromEntries(
  betaQuiz.questions.map((question, index) => [question.id, keys.split(' ')[index]]),
);

test('production content matches the independently scored editorial fixtures', () => {
  assert.ok(isValidQuiz(betaQuiz));
  assert.equal(betaQuiz.offerSample.days.length, 7);
  const examples = [
    ['a a c b a d c a a d c b', [4, 7, 4, 4, 4, 4], ['logic']],
    ['a a c b d d c a a d d b', [4, 7, 4, 4, 7, 4], ['logic', 'execution']],
    ['a d c b a d c b a d c b', [4, 4, 4, 4, 4, 4], [...dimensions]],
    ['a b c b d d c a a d d b', [4, 4, 4, 4, 7, 4], ['execution']],
  ] as const;
  for (const [choices, scores, leaders] of examples) {
    const result = scoreQuiz(betaQuiz, answersFor(choices));
    assert.deepEqual(dimensions.map(dimension => result?.scores[dimension]), scores);
    assert.deepEqual(result?.leaders, leaders);
  }
});
