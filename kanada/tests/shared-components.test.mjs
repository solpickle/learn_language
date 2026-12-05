import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {normalizePhrase, resolveAssetURL} from "../shared/components.mjs";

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

test("shared components render authored text through DOM textContent and gate audio on a path", () => {
  const source = readFileSync(new URL("../shared/components.mjs", import.meta.url), "utf8");
  assert.match(source, /node\.textContent = text/);
  assert.match(source, /if \(audioURL\)/);
  assert.match(source, /text\.lang = lang/);
  assert.match(source, /script\.lang = "kn"/);
  assert.match(source, /learn-shared-conversation/);
  assert.ok(source.includes('speakerRole: turn.speakerRole || (/^(you|learner|me)$/i.test'));
  assert.match(source, /learn-pattern__segments/);
  assert.match(source, /createSectionNavigation/);
  assert.match(source, /createQuizQuestionFrame/);
});

test("Day 1 pilot preserves its progress key, activity anchors and existing quiz behavior", () => {
  const app = readFileSync(new URL("../day-1/app.js", import.meta.url), "utf8");
  const html = readFileSync(new URL("../day-1/index.html", import.meta.url), "utf8");
  const content = readFileSync(new URL("../day-1/content.mjs", import.meta.url), "utf8");
  assert.match(app, /learn-kannada-day-1-v1/);
  assert.match(app, /createTimedAnswerHighlights/);
  assert.match(app, /createConversationCard\(dialogue/);
  assert.match(html, /id="phrases"/);
  assert.match(html, /id="pattern"/);
  assert.match(html, /id="dialogue"/);
  assert.match(html, /id="pairings"/);
  assert.match(html, /id="story"/);
  assert.match(html, /id="quiz"/);
  assert.match(html, /id="mission"/);
  assert.match(html, /id="sources"/);
  assert.match(content, /audioItems/);
});

test("Pages publish workflow copies every shared browser runtime module", () => {
  const workflow = readFileSync(new URL("../../.github/workflows/publish.yml", import.meta.url), "utf8");
  assert.match(workflow, /mkdir -p .*_site\/kanada\/shared/);
  assert.match(workflow, /cp kanada\/shared\/tokens\.css kanada\/shared\/components\.css kanada\/shared\/components\.mjs kanada\/shared\/audio-ui\.mjs _site\/kanada\/shared\//);
  for (const path of ["tokens.css", "components.css", "components.mjs", "audio-ui.mjs"]) assert.ok(workflow.includes(`kanada/shared/${path}`), path);
});
