import test from 'node:test';
import assert from 'node:assert/strict';

import {
  getAnswerClassIndices,
  getTrainingReadiness,
} from '../utils/training.js';

test('training is not ready without two valid question-and-answer pairs', () => {
  assert.equal(getTrainingReadiness([]).ready, false);
  assert.equal(getTrainingReadiness([{ question: 'Hello?', answer: 'Hi.' }]).ready, false);
  assert.equal(getTrainingReadiness(null).ready, false);
});

test('blank questions and answers are not counted as valid pairs', () => {
  const result = getTrainingReadiness([
    { question: '   ', answer: 'Hello' },
    { question: 'How are you?', answer: '   ' },
    { question: 'Good morning?', answer: 'Morning' },
  ]);

  assert.equal(result.ready, false);
  assert.equal(result.pairCount, 1);
});

test('training requires at least two distinct answer classes', () => {
  const result = getTrainingReadiness([
    { question: 'Hello?', answer: 'Hi.' },
    { question: 'Hey?', answer: 'Hi.' },
  ]);

  assert.equal(result.ready, false);
  assert.equal(result.answers.length, 1);
  assert.match(result.message, /two different answer texts/i);
});

test('answer vocabulary preserves first-seen order and deduplicates exact strings', () => {
  const result = getTrainingReadiness([
    { question: 'Hello?', answer: 'Hi.' },
    { question: 'Goodbye?', answer: 'Bye.' },
    { question: 'Hey?', answer: 'Hi.' },
  ]);

  assert.equal(result.ready, true);
  assert.deepEqual(result.answers, ['Hi.', 'Bye.']);
});

test('repeated answers map to the same classifier class index', () => {
  const pairs = [
    { question: 'Hello?', answer: 'Hi.' },
    { question: 'Goodbye?', answer: 'Bye.' },
    { question: 'Hey?', answer: 'Hi.' },
  ];

  assert.deepEqual(getAnswerClassIndices(pairs, ['Hi.', 'Bye.']), [0, 1, 0]);
});

test('mapping rejects an answer that is absent from the class vocabulary', () => {
  assert.throws(
    () => getAnswerClassIndices([{ question: 'Unknown?', answer: 'Unknown answer' }], ['Known answer']),
    /No classifier class exists/,
  );
});
