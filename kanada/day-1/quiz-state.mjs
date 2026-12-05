// Quiz selections are keyed by stable question IDs. The marker handles the
// former boolean-only format, which cannot reconstruct a wrong option.
export const LEGACY_INCORRECT_ANSWER = "__legacy-incorrect__";

export function restoreEssentialAnswers(questions, saved) {
  const restored = {};
  for (const [index, question] of questions.entries()) {
    const value = Array.isArray(saved) ? saved[index] : saved?.[question.id];
    if (value === true) restored[question.id] = question.correct;
    else if (value === false) restored[question.id] = LEGACY_INCORRECT_ANSWER;
    else if (question.choices.includes(value) || value === LEGACY_INCORRECT_ANSWER) restored[question.id] = value;
    else restored[question.id] = null;
  }
  return restored;
}

export function essentialAnswersCount(questions, answers) {
  return questions.filter(question => answers[question.id] !== null && answers[question.id] !== undefined).length;
}
