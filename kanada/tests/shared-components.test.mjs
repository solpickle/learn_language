import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {createConversationCard, createPhraseCard, normalizePhrase, resolveAssetURL} from "../shared/components.mjs";

class TestNode {
  constructor(tagName) { this.tagName = tagName.toUpperCase(); this.children = []; this.dataset = {}; this.attributes = {}; this.listeners = {}; }
  append(...nodes) { this.children.push(...nodes); }
  setAttribute(name, value) { this.attributes[name] = value; }
  addEventListener(type, callback) { this.listeners[type] = callback; }
}

function testDocument(baseURI) {
  return {baseURI, createElement: tag => new TestNode(tag), getElementById: () => null};
}

test("shared phrase adapter keeps required text, optional fields and omits missing audio", () => {
  const phrase = normalizePhrase({id:"hello", kannada:"ನಮಸ್ಕಾರ", roman:"Namaskāra", english:"Hello", note:"Greet politely."});
  assert.deepEqual(phrase, {id:"hello", kannada:"ನಮಸ್ಕಾರ", roman:"Namaskāra", english:"Hello", bengali:"", hindi:"", context:"Greet politely.", audio:""});
  const bridged = normalizePhrase({bengali:"নমস্কার", hindi:"नमस्ते", context:"Use politely.", audio:"./audio/hello.mp3"});
  assert.equal(bridged.bengali, "নমস্কার");
  assert.equal(bridged.hindi, "नमस्ते");
  assert.equal(bridged.audio, "./audio/hello.mp3");
});

test("asset paths resolve relative to nested lesson modules and retain a Pages base path", () => {
  assert.equal(resolveAssetURL("./audio/namaskara.mp3", "https://example.test/learn_language/kanada/day-1/app.js"), "https://example.test/learn_language/kanada/day-1/audio/namaskara.mp3");
  assert.equal(resolveAssetURL("../audio/slowly.mp3", "https://example.test/learn_language/kanada/day-1/app.js"), "https://example.test/learn_language/kanada/audio/slowly.mp3");
  assert.equal(resolveAssetURL("", "https://example.test/kanada/day-1/app.js"), null);
});

test("phrase and conversation cards resolve playback URLs against the supplied lesson module", () => {
  const doc = testDocument("https://example.test/learn_language/kanada/day-1/");
  const playCalls = [];
  const onPlay = (...args) => playCalls.push(args);
  const phrase = {id:"hello", kannada:"ನಮಸ್ಕಾರ", roman:"Namaskaara", english:"Hello"};
  const phraseCard = createPhraseCard(phrase, {audioBaseURL:"https://example.test/learn_language/kanada/day-1/app.js", audioPath:"./audio/hello.mp3", onPlay}, doc);
  const phraseButton = phraseCard.children.find(node => node.tagName === "BUTTON");
  phraseButton.listeners.click();
  assert.equal(playCalls[0][0], phrase);
  assert.equal(playCalls[0][2], "https://example.test/learn_language/kanada/day-1/audio/hello.mp3");
  const documentBasedCard = createPhraseCard(phrase, {audioPath:"./audio/hello.mp3", onPlay}, doc);
  documentBasedCard.children.find(node => node.tagName === "BUTTON").listeners.click();
  assert.equal(playCalls[1][2], "https://example.test/learn_language/kanada/day-1/audio/hello.mp3");

  const turns = [
    {...phrase, id:"question", audioId:"question", speaker:"YOU"},
    {...phrase, id:"answer", audioId:"answer", speaker:"MAYA"}
  ];
  const conversation = createConversationCard(turns, {
    audioBaseURL:"https://example.test/learn_language/kanada/day-1/app.js",
    audioPath:turn => `./audio/${turn.audioId}.mp3`,
    onPlay
  }, doc);
  const buttons = conversation.children.flatMap(card => card.children).filter(node => node.tagName === "BUTTON");
  assert.equal(buttons.length, 2);
  buttons[0].listeners.click();
  buttons[1].listeners.click();
  assert.deepEqual(playCalls.slice(2).map(call => call[2]), [
    "https://example.test/learn_language/kanada/day-1/audio/question.mp3",
    "https://example.test/learn_language/kanada/day-1/audio/answer.mp3"
  ]);
});

test("phrase and conversation cards omit audio controls without a playback callback", () => {
  const doc = testDocument("https://example.test/learn_language/kanada/day-1/");
  const phrase = {id:"hello", kannada:"ನಮಸ್ಕಾರ", roman:"Namaskaara", english:"Hello", audio:"./audio/hello.mp3"};
  const phraseCard = createPhraseCard(phrase, {}, doc);
  const conversation = createConversationCard([{...phrase, speaker:"YOU"}], {}, doc);
  assert.equal(phraseCard.children.filter(node => node.tagName === "BUTTON").length, 0);
  assert.equal(conversation.children[0].children.filter(node => node.tagName === "BUTTON").length, 0);
});

test("conversation presentation uses aligned chat turns, compact controls and omits repeated context", () => {
  const doc = testDocument("https://example.test/learn_language/kanada/day-1/");
  const turns = [
    {kannada:"ನಮಸ್ಕಾರ", roman:"Namaskaara", english:"Hello", context:"Phrase explanation", audio:"./audio/hello.mp3", speaker:"Neighbour"},
    {kannada:"ನಮಸ್ಕಾರ", roman:"Namaskaara", english:"Hello", context:"Another explanation", audio:"./audio/hello.mp3", speaker:"You"}
  ];
  const conversation = createConversationCard(turns, {audioBaseURL:doc.baseURI, onPlay:() => {}}, doc);
  const [other, learner] = conversation.children;
  assert.equal(other.dataset.speakerRole, "other");
  assert.equal(learner.dataset.speakerRole, "learner");
  assert.equal(other.className.includes("learn-conversation-turn"), true);
  assert.equal(other.children[0].children.length, 4, "speaker, Kannada, romanization and English remain; context is omitted");
  assert.equal(other.children.find(node => node.tagName === "BUTTON").textContent, "▶");

  const standalone = createPhraseCard(turns[0], {onPlay:() => {}}, doc);
  const phraseButton = standalone.children.find(node => node.tagName === "BUTTON");
  assert.equal(standalone.children[0].children.length, 4, "standalone phrase keeps its context");
  assert.equal(phraseButton.textContent, "▶ Listen");
  const css = readFileSync(new URL("../shared/components.css", import.meta.url), "utf8");
  assert.match(css, /width:85%;max-width:85%;min-width:0/);
  assert.match(css, /\[data-speaker-role="other"\]\{justify-self:start\}/);
  assert.match(css, /\[data-speaker-role="learner"\]\{justify-self:end\}/);
  assert.match(css, /width:44px;height:44px;min-width:44px;min-height:44px/);
  assert.match(css, /@media\(max-width:400px\).*width:92%/);
});

test("conversation play icon announces and resets its playback state", async () => {
  const doc = testDocument("https://example.test/learn_language/kanada/day-1/");
  let finishPlayback;
  const conversation = createConversationCard([{kannada:"ನಮಸ್ಕಾರ", english:"Hello", speaker:"Neighbour", audio:"./audio/hello.mp3"}], {
    onPlay:() => new Promise(resolve => { finishPlayback = resolve; })
  }, doc);
  const button = conversation.children[0].children.find(node => node.tagName === "BUTTON");
  assert.equal(button.attributes["aria-label"], "Play Hello");
  assert.equal(button.attributes["data-playback-state"], "idle");
  const pending = button.listeners.click();
  assert.equal(button.textContent, "▶", "the action remains a play/replay control while audio is active");
  assert.equal(button.attributes["aria-label"], "Replay Hello, currently playing");
  assert.equal(button.attributes["data-playback-state"], "playing");
  finishPlayback(true);
  await pending;
  assert.equal(button.textContent, "▶");
  assert.equal(button.attributes["aria-label"], "Play Hello");
  assert.equal(button.attributes["data-playback-state"], "idle");
  const css = readFileSync(new URL("../shared/components.css", import.meta.url), "utf8");
  assert.match(css, /data-playback-state="playing"\]\{animation:learn-conversation-playing/);
  assert.match(css, /prefers-reduced-motion:reduce\).*learn-shared-conversation .*animation:none!important/);
});

test("shared components render authored text through DOM textContent and gate audio on a path", () => {
  const source = readFileSync(new URL("../shared/components.mjs", import.meta.url), "utf8");
  assert.match(source, /node\.textContent = text/);
  assert.match(source, /if \(audioURL && typeof onPlay === "function"\)/);
  assert.match(source, /text\.lang = lang/);
  assert.match(source, /script\.lang = "kn"/);
  assert.match(source, /learn-shared-conversation/);
  assert.ok(source.includes('speakerRole: turn.speakerRole || (/^(you|learner|me)$/i.test'));
  assert.match(source, /learn-pattern__segments/);
  assert.match(source, /createSectionNavigation/);
  assert.match(source, /createQuizQuestionFrame/);
  assert.match(source, /select\.id = "rate"/);
  assert.match(source, /stop\.id = "stop"/);
  assert.match(source, /status\.id = "status"/);
});

test("Day 1 pilot preserves its progress key, activity anchors and existing quiz behavior", () => {
  const app = readFileSync(new URL("../day-1/app.js", import.meta.url), "utf8");
  const html = readFileSync(new URL("../day-1/index.html", import.meta.url), "utf8");
  const content = readFileSync(new URL("../day-1/content.mjs", import.meta.url), "utf8");
  assert.match(app, /learn-kannada-day-1-v1/);
  assert.match(app, /\.\.\.previous, answers, essentialAnswers, mission:.*completed:.*roman:.*english:.*rate:/);
  assert.match(app, /createTimedAnswerHighlights/);
  assert.match(app, /createConversationCard\(conversationTurns/);
  assert.match(html, /id="phrases"/);
  assert.match(html, /id="pattern"/);
  assert.match(html, /id="dialogue"/);
  assert.match(html, /id="pairings"/);
  assert.match(html, /id="story"/);
  assert.match(html, /id="quiz"/);
  assert.match(html, /id="mission"/);
  assert.match(html, /id="sources"/);
  assert.match(content, /audioItems/);
  assert.match(app, /audioBaseURL: import\.meta\.url/);
  assert.match(app, /createConversationCard\(conversationTurns, \{\s*audioBaseURL: import\.meta\.url/s);
  assert.match(app, /createConversationCard\(dialogue, \{audioBaseURL:import\.meta\.url/s);
  assert.match(html, /app\.js\?v=day-1-chat-style-20261205-r2/);
  assert.match(app, /content\.mjs\?v=day-1-review-fixes-20261205/);
  assert.match(app, /shared\/components\.mjs\?v=chat-conversation-20261205-r2/);
  assert.match(app, /shared\/audio-ui\.mjs\?v=chat-conversation-20261205-r2/);
  assert.match(readFileSync(new URL("../shared/audio-ui.mjs", import.meta.url), "utf8"), /components\.mjs\?v=chat-conversation-20261205-r2/);
  assert.match(html, /components\.css\?v=chat-conversation-20261205-r2/);
});

test("Pages publish workflow copies every shared browser runtime module", () => {
  const workflow = readFileSync(new URL("../../.github/workflows/publish.yml", import.meta.url), "utf8");
  assert.match(workflow, /mkdir -p .*_site\/kanada\/shared/);
  assert.match(workflow, /cp kanada\/shared\/tokens\.css kanada\/shared\/components\.css kanada\/shared\/components\.mjs kanada\/shared\/audio-ui\.mjs _site\/kanada\/shared\//);
  for (const path of ["tokens.css", "components.css", "components.mjs", "audio-ui.mjs"]) assert.ok(workflow.includes(`kanada/shared/${path}`), path);
  assert.match(workflow, /kanada\/day-1\/quiz-state\.mjs _site\/kanada\/day-1\//);
});
