// Keep essential practice answers by stable question ID while tolerating the
// boolean-only prototype format used during early local testing.
export function restoreEssentialSelections(questions, value) {
  const restored = {};
  for (const [index, question] of questions.entries()) {
    const answer = Array.isArray(value) ? value[index] : value?.[question.id];
    if (typeof answer === "string" && question.choices.includes(answer)) restored[question.id] = answer;
    else if (answer === true) restored[question.id] = question.correct;
  }
  return restored;
}

export function essentialQuestionsComplete(questions, answers) {
  return questions.every(question => typeof answers?.[question.id] === "string" && question.choices.includes(answers[question.id]));
}
