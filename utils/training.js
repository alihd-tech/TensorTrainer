/**
 * Pure validation helpers for the browser-side training workflow.
 * Kept framework- and TensorFlow-independent so they can be unit tested in Node.
 */

export function getTrainingReadiness(pairs) {
  const validPairs = (Array.isArray(pairs) ? pairs : []).filter((pair) => (
    pair
    && typeof pair.question === 'string'
    && pair.question.trim().length > 0
    && typeof pair.answer === 'string'
    && pair.answer.trim().length > 0
  ));

  const answers = [...new Set(validPairs.map((pair) => pair.answer.trim()))];

  if (validPairs.length < 2) {
    return {
      ready: false,
      pairCount: validPairs.length,
      answers,
      message: 'Add at least two valid question-and-answer pairs before training.',
    };
  }

  if (answers.length < 2) {
    return {
      ready: false,
      pairCount: validPairs.length,
      answers,
      message: 'Add at least two different answer texts. Each distinct answer becomes a classifier class.',
    };
  }

  return {
    ready: true,
    pairCount: validPairs.length,
    answers,
    message: '',
  };
}

export function getAnswerClassIndices(pairs, answers) {
  const answerToIndex = new Map(answers.map((answer, index) => [answer, index]));

  return pairs.map((pair) => {
    const answer = typeof pair?.answer === 'string' ? pair.answer.trim() : '';
    const index = answerToIndex.get(answer);

    if (index === undefined) {
      throw new Error(`No classifier class exists for answer: ${answer || '(empty answer)'}`);
    }

    return index;
  });
}
