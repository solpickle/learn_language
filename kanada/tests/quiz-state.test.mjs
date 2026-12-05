import test from "node:test";
import assert from "node:assert/strict";
import {essentialQuestions} from "../day-1/content.mjs";
import {restoreEssentialAnswers, essentialAnswersCount, LEGACY_INCORRECT_ANSWER} from "../day-1/quiz-state.mjs";

test("essential quiz selections restore by stable question ID", () => {
  const saved = {"greeting":"Thank you", "your-name":"Your name"};
  const restored = restoreEssentialAnswers(essentialQuestions, saved);
  assert.equal(restored.greeting, "Thank you");
  assert.equal(restored["your-name"], "Your name");
  assert.equal(restored["friendly-reply"], null);
  assert.equal(essentialAnswersCount(essentialQuestions, restored), 2);
});

test("old boolean-only essential quiz data migrates without inventing a wrong choice", () => {
  const old = [true, false, null, true, false, false];
  const restored = restoreEssentialAnswers(essentialQuestions, old);
  assert.equal(restored[essentialQuestions[0].id], essentialQuestions[0].correct);
  assert.equal(restored[essentialQuestions[1].id], LEGACY_INCORRECT_ANSWER);
  assert.equal(restored[essentialQuestions[2].id], null);
  assert.equal(essentialAnswersCount(essentialQuestions, restored), 5);
});

test("invalid saved choices are ignored and reset produces an unanswered quiz", () => {
  const restored = restoreEssentialAnswers(essentialQuestions, {greeting:"not an offered answer"});
  assert.equal(restored.greeting, null);
  const reset = restoreEssentialAnswers(essentialQuestions, null);
  assert.ok(essentialQuestions.every(question => reset[question.id] === null));
  assert.equal(essentialAnswersCount(essentialQuestions, reset), 0);
});

test("Day 1 storage continues to merge the old quiz and completion fields", async () => {
  const {readFileSync} = await import("node:fs");
  const app = readFileSync(new URL("../day-1/app.js", import.meta.url), "utf8");
  assert.match(app, /JSON\.parse\(localStorage\.getItem\(storeKey\) \|\| "null"\)/);
  assert.match(app, /\.\.\.previous, answers, essentialAnswers, mission:.*completed:.*roman:.*english:.*rate:/);
  assert.match(app, /if \(Array\.isArray\(saved\.answers\).*answers = saved\.answers/);
  assert.match(app, /if \(saved\.completed\) \{ \$\("complete"\)\.dataset\.done = "true"/);
});

test("essential quiz keeps the selected option, answer, explanation, and practice reset visible", async () => {
  const {readFileSync} = await import("node:fs");
  const app = readFileSync(new URL("../day-1/app.js", import.meta.url), "utf8");
  assert.match(app, /const selected = essentialAnswers\[question\.id\]/);
  assert.match(app, /setAttribute\("aria-pressed", String\(isSelected\)\)/);
  assert.match(app, /Correct answer: \$\{question\.correct\}\. \$\{question\.explanation\}/);
  assert.match(app, /essentialAnswers\[question\.id\] = choice/);
  assert.match(app, /reset-essential-quiz/);
  assert.match(app, /essentialAnswers = restoreEssentialAnswers\(essentialQuestions, null\)/);
});
