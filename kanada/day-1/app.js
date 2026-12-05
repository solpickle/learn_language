import {phrases, introductionPhrases, dialogue, essentialConversation, strangerPairs, story, questions, essentialPhrases, essentialPatterns, replyPairs, essentialQuestions} from "./content.mjs?v=day-1-review-fixes-20261205";
import {restoreEssentialAnswers, essentialAnswersCount, LEGACY_INCORRECT_ANSWER} from "./quiz-state.mjs?v=day-1-review-fixes-20261205";
import {createTimedAnswerHighlights} from "../quiz-feedback.mjs";
import {createLessonHeader, createPhraseCard, createConversationCard, createSentencePattern} from "../shared/components.mjs?v=chat-conversation-20261205-r2";
import {mountAudioToolbar} from "../shared/audio-ui.mjs?v=chat-conversation-20261205-r2";

const $ = id => document.getElementById(id);
const audioToolbar = mountAudioToolbar({container: $("audio-toolbar"), onRateChange: saveProgress, onStop: () => stopAudio()});
const rate = audioToolbar.rate;
const romanToggle = $("show-roman"), englishToggle = $("show-english");
const storyMode = $("story-mode");
const storeKey = "learn-kannada-day-1-v1";
let currentAudio = null, playToken = 0, activeRow = null, cancelCurrent = null;
let answers = Array(questions.length).fill(null);
let essentialAnswers = restoreEssentialAnswers(essentialQuestions, null);
const highlights = createTimedAnswerHighlights(questions.length, {onExpire: () => renderQuiz()});
const essentialHighlights = createTimedAnswerHighlights(essentialQuestions.length, {onExpire: () => renderEssentialQuiz()});

function saveProgress() {
  try {
    const previous = JSON.parse(localStorage.getItem(storeKey) || "null") || {};
    localStorage.setItem(storeKey, JSON.stringify({...previous, answers, essentialAnswers, mission: $("mission-done").checked, completed: $("complete").dataset.done === "true", roman:romanToggle.checked, english:englishToggle.checked, rate:rate.value}));
  } catch { $("completion").textContent = "Progress could not be saved in this browser."; }
}
function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(storeKey) || "null");
    if (!saved) return;
    if (Array.isArray(saved.answers) && saved.answers.length === answers.length) answers = saved.answers.map(v => v === true || v === false ? v : null);
    essentialAnswers = restoreEssentialAnswers(essentialQuestions, saved.essentialAnswers);
    if (typeof saved.mission === "boolean") $("mission-done").checked = saved.mission;
    if (typeof saved.roman === "boolean") romanToggle.checked = saved.roman;
    if (typeof saved.english === "boolean") englishToggle.checked = saved.english;
    if (["0.6","0.8","1"].includes(saved.rate)) rate.value = saved.rate;
    if (saved.completed) { $("complete").dataset.done = "true"; $("completion").textContent = "Day 1 finished on this browser. You can practice again anytime."; }
  } catch { /* Private browsing can deny storage; the lesson still works. */ }
}
function el(tag, className, value) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (value !== undefined) node.textContent = value;
  return node;
}
function stopAudio(message = "Audio stopped.", state = "idle") {
  ++playToken;
  if (cancelCurrent) { const cancel = cancelCurrent; cancelCurrent = null; cancel(); }
  if (currentAudio) { currentAudio.pause(); currentAudio.removeAttribute("src"); currentAudio.load(); currentAudio = null; }
  if (activeRow) { activeRow.classList.remove("story-active"); activeRow = null; }
  audioToolbar.setState(state, message);
}
function play(id, row) {
  stopAudio("Loading Kannada audio…", "loading");
  const token = playToken;
  if (row) { activeRow = row; row.classList.add("story-active"); }
  const audio = new Audio(new URL(`./audio/${id}.mp3`, import.meta.url).href);
  currentAudio = audio;
  audio.playbackRate = Number(rate.value);
  audio.preservesPitch = true;
  return new Promise(resolve => {
    let settled = false;
    const finish = ok => {
      if (settled) return;
      settled = true;
      if (cancelCurrent === cancel) cancelCurrent = null;
      if (token === playToken) {
        if (activeRow) activeRow.classList.remove("story-active");
        activeRow = null; currentAudio = null;
        audioToolbar.setState(ok ? "idle" : "error", ok ? "Finished. Listen again or continue." : "Audio could not play. Check your connection and try again.");
      }
      resolve(ok && token === playToken);
    };
    const cancel = () => finish(false);
    cancelCurrent = cancel;
    audio.onplaying = () => { if (token === playToken) audioToolbar.setState("playing", "Playing saved Kannada audio. Listen, then repeat."); };
    audio.onended = () => finish(true);
    audio.onerror = () => finish(false);
    audio.play().catch(() => finish(false));
  });
}
function row(item, showSpeaker = false) {
  return createPhraseCard(item, {
    audioBaseURL: import.meta.url,
    audioPath: `./audio/${item.audioId || item.id}.mp3`,
    onPlay: (phrase, card) => play(phrase.audioId || phrase.id, card),
    speaker: showSpeaker ? item.speaker : ""
  });
}
function applyVisibility() {
  document.querySelectorAll("[data-roman]").forEach(node => node.hidden = !romanToggle.checked);
  document.querySelectorAll("[data-english]").forEach(node => node.hidden = !englishToggle.checked);
  applyStoryMode();
}
function applyStoryMode() {
  if (!storyMode) return;
  const mode = storyMode.value;
  for (const node of $("story-list").children) {
    node.querySelector("h3").hidden = mode === "audio";
    node.querySelector("[data-roman]").hidden = mode !== "both" || !romanToggle.checked;
    node.querySelector("[data-english]").hidden = mode !== "both" || !englishToggle.checked;
  }
  $("reveal-story").hidden = mode !== "audio";
}
function revealItem(question) {
  if (question.reveal) return question.reveal;
  const item = [...phrases, ...introductionPhrases].find(phrase => phrase.id === question.audioId);
  return item ? `${item.kannada} · ${item.roman} · ${question.correct}` : question.correct;
}
function renderQuiz() {
  const container = $("quiz-list");
  container.replaceChildren();
  questions.forEach((question, index) => {
    const section = el("div", "quiz-item");
    const listen = el("button", "secondary quiz-play", `▶ Play clip ${index + 1}`);
    listen.type = "button";
    listen.addEventListener("click", () => play(question.audioId));
    const choices = el("div", "answer-options");
    const reveal = el("p", "quiz-reveal");
    reveal.setAttribute("role", "status");
    reveal.setAttribute("aria-live", "polite");
    const resolved = answers[index] !== null;
    question.choices.forEach(choice => {
      const option = el("button", highlights.classFor(index, choice, question.correct), choice);
      option.type = "button";
      option.addEventListener("click", () => {
        answers[index] = choice === question.correct;
        highlights.flash(index, choice);
        renderQuiz(); saveProgress();
      });
      choices.append(option);
    });
    if (resolved) reveal.textContent = `${answers[index] ? "Correct" : "Good try"} · ${revealItem(question)}`;
    section.append(listen, choices, reveal);
    container.append(section);
  });
  const done = answers.every(answer => answer !== null);
  $("quiz-score").textContent = done ? `${answers.filter(Boolean).length} of ${answers.length} correct. Replay any clip to practice.` : `${answers.filter(answer => answer !== null).length} of ${answers.length} answered`;
}
function renderEssentialQuiz() {
  const container = $("essential-quiz-list");
  container.replaceChildren();
  essentialQuestions.forEach((question, index) => {
    const section = el("div", "essential-question");
    const heading = el("h3", "question-prompt", `${index + 1}. ${question.prompt}`);
    const listen = el("button", "secondary quiz-play", `▶ Listen to clip ${index + 1}`);
    listen.type = "button";
    listen.setAttribute("aria-label", `Play Kannada audio for question ${index + 1}`);
    listen.addEventListener("click", () => play(question.audioId));
    const choices = el("div", "answer-options");
    const selected = essentialAnswers[question.id];
    question.choices.forEach(choice => {
      const isSelected = selected === choice;
      const selectionClass = isSelected ? (choice === question.correct ? "selected-correct" : "selected-incorrect") : "";
      const temporaryClass = essentialHighlights.classFor(index, choice, question.correct);
      const option = el("button", [temporaryClass, selectionClass].filter(Boolean).join(" "), choice);
      option.type = "button";
      option.setAttribute("aria-pressed", String(isSelected));
      option.addEventListener("click", () => {
        essentialAnswers[question.id] = choice;
        essentialHighlights.flash(index, choice);
        renderEssentialQuiz(); saveProgress();
      });
      choices.append(option);
    });
    const reveal = el("p", "quiz-reveal");
    reveal.setAttribute("role", "status");
    reveal.setAttribute("aria-live", "polite");
    if (selected === LEGACY_INCORRECT_ANSWER) {
      reveal.textContent = `Your earlier answer was incorrect, but the old format did not save which option you chose. Correct answer: ${question.correct}. ${question.explanation} ${question.reveal}`;
    } else if (selected !== null && selected !== undefined) {
      const correct = selected === question.correct;
      reveal.textContent = `${correct ? "Correct" : `You chose “${selected}”. Correct answer: ${question.correct}.`} ${question.explanation} ${question.reveal}`;
    }
    section.append(heading, listen, choices, reveal);
    container.append(section);
  });
  const count = essentialAnswersCount(essentialQuestions, essentialAnswers);
  const done = count === essentialQuestions.length;
  const correctCount = essentialQuestions.filter(question => essentialAnswers[question.id] === question.correct).length;
  $("essential-quiz-score").textContent = done ? `${correctCount} of ${essentialQuestions.length} correct. Change any answer to practise again.` : `${count} of ${essentialQuestions.length} answered · ${correctCount} correct`;
  $("complete").disabled = !done;
  $("reset-essential-quiz").textContent = done ? "Practice again" : "Reset answers";
}

loadProgress();
$("lesson-header").replaceChildren(createLessonHeader({href:"../", linkLabel:"Home", category:"Day 01 · Daily lesson", title:"Your first conversation", objective:"Meet someone and start speaking Kannada.", difficulty:"Beginner", duration:"10–15 min"}));
const conversationTurns = essentialConversation.map(turn => ({...turn, speakerRole:turn.speaker === "You" ? "learner" : "other"}));
$("conversation-list").append(createConversationCard(conversationTurns, {
  audioBaseURL: import.meta.url,
  audioPath: turn => `./audio/${turn.audioId || turn.id}.mp3`,
  onPlay: (turn, card) => play(turn.audioId || turn.id, card)
}));
essentialPhrases.forEach(item => $("phrase-list").append(row(item)));
essentialPatterns.forEach(pattern => {
  const card = el("article", "pattern-card");
  card.append(el("h3", "pattern-title", pattern.title));
  card.append(createSentencePattern(pattern.segments, {explanation:`${pattern.example} · ${pattern.roman} · ${pattern.meaning}`}));
  const bridge = el("details", "language-bridge");
  const summary = el("summary", "", "Compare with languages you know");
  bridge.append(summary, el("p", "", `বাংলা: ${pattern.bengali}`), el("p", "", `हिन्दी: ${pattern.hindi}`));
  card.append(bridge);
  $("pattern-list").append(card);
});
function lookup(id) { return essentialPhrases.find(item => item.id === id) || introductionPhrases.find(item => item.id === id) || phrases.find(item => item.id === id) || (id === "question" ? {id, audioId:id, kannada:"ನಿಮಗೆ ಕನ್ನಡ ಗೊತ್ತಾ?", roman:"Nimage Kannada gotta?", english:"Do you know Kannada?"} : null); }
replyPairs.forEach(pair => {
  const items = [lookup(pair.questionId), lookup(pair.replyId), ...(pair.alternativeReplyId ? [lookup(pair.alternativeReplyId)] : [])].filter(Boolean);
  const card = el("article", "reply-card");
  const turns = items.map((item, index) => ({...item, speaker:index === 0 ? "Question" : index === 1 ? "Reply" : "Another possible reply", speakerRole:index ? "learner" : "other"}));
  card.append(createConversationCard(turns, {
    audioBaseURL: import.meta.url,
    audioPath: item => `./audio/${item.audioId || item.id}.mp3`,
    onPlay: item => play(item.audioId || item.id)
  }), el("p", "reply-note", pair.note));
  $("reply-list").append(card);
});
$("extended-dialogue-list").append(createConversationCard(dialogue, {audioBaseURL:import.meta.url, audioPath:turn => `./audio/${turn.audioId || turn.id}.mp3`, onPlay:(turn, card) => play(turn.audioId || turn.id, card)}));
const defaultPairings = [
  {title:"Boy and girl · 15", people:"Two school students", context:"Both are waiting for the bus to school.", phraseIds:["study-school", "going-school"]},
  {title:"Boy and boy · 20", people:"Two college students", context:"They meet on the way to class.", phraseIds:["study-college", "going-college"]},
  {title:"Girl and girl · 20", people:"Two college students", context:"They are heading to college by bus.", phraseIds:["study-college", "going-college"]},
  {title:"Woman and man · 35", people:"An office worker and a shop worker", context:"One is commuting to work; the other is going to the market.", phraseIds:["work-office", "work-shop", "going-office", "going-market"]},
  {title:"Older man and schoolboy · 70 and 10", people:"A retired older man and a school student", context:"They exchange a greeting at a busy stop; the boy is with his family.", phraseIds:["going-clinic", "going-school"]}
];
const availablePairs = strangerPairs?.length ? strangerPairs : defaultPairings;
availablePairs.forEach(pair => {
  const card = el("details", "pair-card");
  card.append(el("summary", "", pair.title), el("p", "pair-people", pair.people), el("p", "", pair.context));
  const examples = el("div", "pair-examples");
  pair.phraseIds.forEach(id => { const item = introductionPhrases.find(phrase => phrase.id === id); if (item) examples.append(row(item)); });
  card.append(examples); $("pair-list").append(card);
});
story.forEach((item, i) => $("story-list").append(row(item)));
renderEssentialQuiz(); renderQuiz(); applyVisibility();

function openAnchorDetails() {
  if (!location.hash) return;
  const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (target) {
    target.closest("details")?.setAttribute("open", "");
    requestAnimationFrame(() => target.scrollIntoView({block:"start"}));
  }
}
function setActiveActivity(section) {
  if (!section?.dataset.activity) return;
  const number = section.dataset.activity;
  $("activity-progress").textContent = `DAY 01 · ACTIVITY ${number} OF 6`;
  document.querySelectorAll(".day-nav-links a[href^='#']").forEach(link => {
    if (link.getAttribute("href") === `#${section.id}`) link.setAttribute("aria-current", "step");
    else link.removeAttribute("aria-current");
  });
}
openAnchorDetails();
window.addEventListener("hashchange", openAnchorDetails);
document.querySelectorAll(".day-nav-links a[href^='#']").forEach(link => link.addEventListener("click", () => {
  const target = document.getElementById(link.getAttribute("href").slice(1));
  setActiveActivity(target);
}));
if ("IntersectionObserver" in window) {
  const activityObserver = new IntersectionObserver(entries => {
    const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (visible) setActiveActivity(visible.target);
  }, {rootMargin:"-18% 0px -62% 0px", threshold:[0,.15,.3,.5]});
  document.querySelectorAll("[data-activity]").forEach(section => activityObserver.observe(section));
}
romanToggle.addEventListener("change", () => { applyVisibility(); saveProgress(); });
englishToggle.addEventListener("change", () => { applyVisibility(); saveProgress(); });
rate.addEventListener("change", saveProgress);
storyMode.addEventListener("change", applyStoryMode);
$("mission-done").addEventListener("change", saveProgress);
$("reset-essential-quiz").addEventListener("click", () => {
  essentialHighlights.reset();
  essentialAnswers = restoreEssentialAnswers(essentialQuestions, null);
  renderEssentialQuiz(); saveProgress();
});
$("reveal-story").addEventListener("click", () => { storyMode.value = "both"; applyStoryMode(); });
$("stop-story").addEventListener("click", () => stopAudio());
$("play-conversation").addEventListener("click", async () => { for (const [index, turn] of conversationTurns.entries()) { const ok = await play(turn.audioId || turn.id, $("conversation-list").querySelectorAll(".learn-phrase-card")[index]); if (!ok) break; } });
$("play-story").addEventListener("click", async () => { stopAudio("Starting the story…"); for (const [index, item] of story.entries()) { const ok = await play(item.id, $("story-list").children[index]); if (!ok) break; } });
$("complete").addEventListener("click", () => {
  if (essentialAnswersCount(essentialQuestions, essentialAnswers) !== essentialQuestions.length) return;
  $("complete").dataset.done = "true";
  $("completion").textContent = "Day 1 finished! Come back and replay the conversation tomorrow.";
  saveProgress();
});
window.addEventListener("pagehide", () => stopAudio("Audio stopped."), {once:true});
