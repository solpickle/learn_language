import {phrases, introductionPhrases, dialogue, strangerPairs, story, questions} from "./content.mjs?v=day-1-bus-stop-20261126";
import {createTimedAnswerHighlights} from "../quiz-feedback.mjs";
import {createLessonHeader, createPhraseCard, createConversationCard, createSentencePattern} from "../shared/components.mjs?v=step-02-audio-hardening-20261205";
import {mountAudioToolbar} from "../shared/audio-ui.mjs?v=step-02-audio-hardening-20261205";

const $ = id => document.getElementById(id);
const audioToolbar = mountAudioToolbar({container: $("audio-toolbar"), onRateChange: saveProgress, onStop: () => stopAudio()});
const rate = audioToolbar.rate;
const romanToggle = $("show-roman"), englishToggle = $("show-english");
const storyMode = $("story-mode");
const storeKey = "learn-kannada-day-1-v1";
let currentAudio = null, playToken = 0, activeRow = null, cancelCurrent = null;
let answers = Array(questions.length).fill(null);
const highlights = createTimedAnswerHighlights(questions.length, {onExpire: () => renderQuiz()});

function saveProgress() {
  try { localStorage.setItem(storeKey, JSON.stringify({answers, completed: $("complete").dataset.done === "true", roman:romanToggle.checked, english:englishToggle.checked, rate:rate.value})); }
  catch { $("completion").textContent = "Progress could not be saved in this browser."; }
}
function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(storeKey) || "null");
    if (!saved) return;
    if (Array.isArray(saved.answers) && saved.answers.length === answers.length) answers = saved.answers.map(v => v === true || v === false ? v : null);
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
function row(item, label, showSpeaker = false) {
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
  const mode = storyMode.value;
  for (const node of $("story-list").children) {
    node.querySelector("h3").hidden = mode === "audio";
    node.querySelector("[data-roman]").hidden = mode !== "both" || !romanToggle.checked;
    node.querySelector("[data-english]").hidden = mode !== "both" || !englishToggle.checked;
  }
  $("reveal-story").hidden = mode !== "audio";
}
function renderQuiz() {
  const container = $("quiz-list");
  container.replaceChildren();
  questions.forEach((question, index) => {
    const section = el("div", "quiz-item");
    const listen = el("button", "", `▶ Play clip ${index + 1}`);
    listen.type = "button";
    listen.addEventListener("click", () => play(question.audioId));
    const choices = el("div", "answer-options");
    const reveal = el("p", "quiz-reveal");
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
    if (resolved) {
      const item = [...phrases, ...introductionPhrases].find(phrase => phrase.id === question.audioId);
      reveal.textContent = `${answers[index] ? "Correct" : "Good try"} · ${item.kannada} · ${item.roman} · ${question.correct}`;
    }
    section.append(listen, choices, reveal);
    container.append(section);
  });
  const done = answers.every(answer => answer !== null);
  $("complete").disabled = !done;
  $("quiz-score").textContent = done ? `${answers.filter(Boolean).length} of ${answers.length} correct. Replay any clip to practice.` : `${answers.filter(answer => answer !== null).length} of ${answers.length} answered`;
}

loadProgress();
$("lesson-header").replaceChildren(createLessonHeader({href: "../", category: "Daily lesson · Day 1", title: "Your first conversation", objective: "Meet someone at a bus stop. Say hello, introduce yourself, and find out where they live, work, or study.", difficulty: "Beginner", duration: "10 minutes"}));
$("pattern-segments").replaceChildren(createSentencePattern([
  {kannada:"ನನಗೆ",roman:"nanage",meaning:"to me",role:"subject",href:"../read/#word-nanage"},
  {kannada:"ಸ್ವಲ್ಪ",roman:"swalpa",meaning:"a little",role:"object",href:"../read/#word-swalpa"},
  {kannada:"ಕನ್ನಡ",roman:"Kannada",meaning:"Kannada",role:"object",href:"../read/#word-kannada"},
  {kannada:"ಗೊತ್ತು",roman:"gottu",meaning:"known / familiar",role:"verb",href:"../read/#word-gottu"}
]));
phrases.forEach(item => $("phrase-list").append(row(item, "Listen")));
$("dialogue-list").append(createConversationCard(dialogue, {
  audioBaseURL: import.meta.url,
  audioPath: turn => `./audio/${turn.audioId || turn.id}.mp3`,
  onPlay: (turn, card) => play(turn.audioId || turn.id, card)
}));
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
  card.append(el("summary", "", pair.title), el("p", "pair-people", pair.people), el("p", "pair-context", pair.context));
  const examples = el("div", "pair-examples");
  for (const id of pair.phraseIds) {
    const item = introductionPhrases.find(phrase => phrase.id === id);
    if (item) examples.append(row(item, "Listen"));
  }
  card.append(examples);
  $("pair-list").append(card);
});
story.forEach((item, i) => $("story-list").append(row(item, `Line ${i + 1}`)));
renderQuiz(); applyVisibility();
romanToggle.addEventListener("change", () => { applyVisibility(); saveProgress(); });
englishToggle.addEventListener("change", () => { applyVisibility(); saveProgress(); });
rate.addEventListener("change", saveProgress);
storyMode.addEventListener("change", applyStoryMode);
$("reveal-story").addEventListener("click", () => { storyMode.value = "both"; applyStoryMode(); });
$("stop").addEventListener("click", () => stopAudio());
$("stop-story").addEventListener("click", () => stopAudio());
$("play-story").addEventListener("click", async () => {
  stopAudio("Starting the story…");
  for (const [index, item] of story.entries()) {
    const ok = await play(item.id, $("story-list").children[index]);
    if (!ok) break;
  }
});
$("complete").addEventListener("click", () => {
  if (answers.some(answer => answer === null)) return;
  $("complete").dataset.done = "true";
  $("completion").textContent = "Day 1 finished! Come back and replay the conversation tomorrow.";
  saveProgress();
});
window.addEventListener("pagehide", () => stopAudio("Audio stopped."), {once: true});
