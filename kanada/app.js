import {createRecordedController} from "./recorded.mjs";
import {getLessonProgress, lessons, quickPhrase} from "./home-data.mjs";

const $ = selector => document.querySelector(selector);
const journeyTitle = $("#journey-title");
const journeyMeta = $("#journey-meta");
const journeyAction = $("#journey-action");
const progressLabel = $("#progress-label");
const progressFill = $("#progress-fill");
const progressBar = $("[role=progressbar]");
const lessonList = $("#lesson-list");

const progress = getLessonProgress(key => localStorage.getItem(key));
progressLabel.textContent = `${progress.completedCount} of ${progress.total} lessons completed`;
progressBar.setAttribute("aria-valuemax", String(progress.total));
progressBar.setAttribute("aria-valuenow", String(progress.completedCount));
progressFill.style.width = `${progress.completedCount / progress.total * 100}%`;
if (progress.allComplete) {
  journeyTitle.textContent = "You’ve completed the daily lessons";
  journeyMeta.textContent = "Review any lesson whenever you like.";
  journeyAction.href = "#daily-lessons";
  journeyAction.innerHTML = 'Review lessons <span aria-hidden="true">→</span>';
} else {
  const next = progress.nextLesson;
  journeyTitle.textContent = next.title;
  journeyMeta.textContent = `Day ${next.day} · Daily lesson`;
  journeyAction.href = next.href;
  journeyAction.innerHTML = `${progress.completedCount ? "Continue learning" : "Start learning"} <span aria-hidden="true">→</span>`;
}

for (const lesson of lessons) {
  const link = document.createElement("a");
  link.href = lesson.href;
  link.className = "lesson-row";
  const label = document.createElement("span");
  label.innerHTML = `<strong>Day ${lesson.day}</strong><span>${lesson.title}</span>`;
  const status = document.createElement("span");
  status.className = "lesson-status";
  if (progress.completedDays.has(lesson.day)) {
    status.textContent = "Completed";
    status.setAttribute("aria-label", "Completed");
  } else {
    status.textContent = "Open →";
  }
  link.append(label, status);
  lessonList.append(link);
}

const rate = $("#rate");
const stop = $("#stop");
const playbackStatus = $("#playback-status");
function report(event) {
  playbackStatus.textContent = event.message;
  const playing = event.state === "playing" || event.state === "loading";
  stop.hidden = !playing;
  stop.disabled = !playing;
}
const audio = createRecordedController(() => new Audio(), report);
$("#play-phrase").addEventListener("click", () => {
  audio.play(new URL(quickPhrase.audio, import.meta.url).href, Number(rate.value), quickPhrase.id);
});
stop.addEventListener("click", () => audio.stop());
window.addEventListener("pagehide", () => audio.stop(false));
