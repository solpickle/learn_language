import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync, statSync} from "node:fs";
import {fileURLToPath} from "node:url";
import {getLessonProgress, lessons, quickPhrase} from "../home-data.mjs";
import {phrases as dayOnePhrases} from "../day-1/content.mjs";

const root = new URL("../", import.meta.url);
const page = readFileSync(new URL("index.html", root), "utf8");
const complete = days => key => JSON.stringify({completed:days.includes(lessons.find(item => item.key === key)?.day)});

test("no saved progress starts at Day 1 with five published lessons", () => {
  const progress = getLessonProgress(() => null);
  assert.equal(progress.completedCount, 0);
  assert.equal(progress.total, 5);
  assert.equal(progress.nextLesson.day, 1);
  assert.equal(progress.allComplete, false);
});

test("partial progress selects the first incomplete available lesson", () => {
  const progress = getLessonProgress(complete([1, 2]));
  assert.equal(progress.completedCount, 2);
  assert.equal(progress.nextLesson.day, 3);
  assert.equal(progress.nextLesson.title, "Price and quantity");
});

test("all five completed lessons offer review", () => {
  const progress = getLessonProgress(complete([1, 2, 3, 4, 5]));
  assert.equal(progress.completedCount, 5);
  assert.equal(progress.nextLesson, null);
  assert.equal(progress.allComplete, true);
});

test("malformed progress is ignored without claiming completion", () => {
  const progress = getLessonProgress(key => key === lessons[0].key ? "{" : null);
  assert.equal(progress.completedCount, 0);
  assert.equal(progress.nextLesson.day, 1);
});

test("unavailable localStorage is handled without throwing", () => {
  const progress = getLessonProgress(() => { throw new Error("Storage unavailable"); });
  assert.equal(progress.completedCount, 0);
  assert.equal(progress.nextLesson.day, 1);
});

test("lesson and reading links resolve to existing pages and anchors", () => {
  const hrefs = [...page.matchAll(/href="([^"]+)"/g)].map(match => match[1]);
  for (const href of hrefs) {
    if (href.startsWith("https:") || href.startsWith("mailto:")) continue;
    const [path, fragment] = href.split("#");
    const target = new URL(path || "./index.html", root);
    const file = target.pathname.endsWith("/") ? new URL("index.html", target) : target;
    assert.doesNotThrow(() => statSync(fileURLToPath(file)), href);
    if (fragment) {
      const html = readFileSync(fileURLToPath(file), "utf8");
      assert.match(html, new RegExp(`(?:id|name)="${fragment}"`), href);
    }
  }
  for (const lesson of lessons) {
    const file = new URL(lesson.href, root);
    assert.doesNotThrow(() => statSync(fileURLToPath(new URL("index.html", file))), lesson.href);
  }
  for (const route of ["./read/", "./alphabet/", "./numbers/"]) assert.ok(page.includes(`href="${route}"`));
});

test("quick phrase exactly matches the existing Day 1 recording metadata", () => {
  const source = dayOnePhrases.find(item => item.id === quickPhrase.id);
  const manifest = JSON.parse(readFileSync(new URL("day-1/audio/manifest.json", root), "utf8"));
  const audioItem = manifest.phrases.find(item => item.id === quickPhrase.id);
  assert.equal(source.kannada, quickPhrase.kannada);
  assert.equal(source.roman, quickPhrase.roman);
  assert.equal(source.english, quickPhrase.english);
  assert.equal(audioItem.text, quickPhrase.kannada);
  assert.ok(statSync(new URL(quickPhrase.audio, root)).size > 1000);
  assert.match(page, new RegExp(quickPhrase.kannada));
  assert.match(page, /value="0\.6"/);
  assert.match(page, /value="0\.8"/);
  assert.match(page, /value="1"/);
});

test("coming-soon previews are non-interactive and point to no unavailable routes", () => {
  const previews = [...page.matchAll(/<div class="explore-tile [^"]+ unavailable"[^>]*>([\s\S]*?)<\/div>/g)];
  assert.equal(previews.length, 3);
  assert.ok(previews.every(([markup]) => !/<a\b|href=/.test(markup)));
  assert.equal((page.match(/Coming soon/g) || []).length, 3);
});

test("Pages publishes all homepage runtime modules and the reused phrase recording", () => {
  const workflow = readFileSync(new URL("../.github/workflows/publish.yml", root), "utf8");
  assert.match(workflow, /kanada\/home-data\.mjs/);
  assert.match(workflow, /kanada\/recorded\.mjs/);
  assert.match(workflow, /cp kanada\/day-1\/audio\/\*\.mp3/);
  assert.ok(statSync(new URL(quickPhrase.audio, root)).size > 1000);
});
