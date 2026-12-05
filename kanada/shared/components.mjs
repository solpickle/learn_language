export function resolveAssetURL(path, baseURL) {
  if (!path) return null;
  try { return new URL(path, baseURL).href; } catch { return null; }
}

export function normalizePhrase(item = {}) {
  return {
    id: item.id || "",
    kannada: String(item.kannada || ""),
    roman: String(item.roman || ""),
    english: String(item.english || ""),
    bengali: String(item.bengali || ""),
    hindi: String(item.hindi || ""),
    context: String(item.context || item.note || ""),
    audio: item.audio || item.audioUrl || ""
  };
}

const el = (doc, tag, className, text) => {
  const node = doc.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
};

export function createLessonHeader(data, doc = document) {
  const root = el(doc, "section", "learn-shared-header");
  const top = el(doc, "div", "learn-shared-header__top");
  if (data.href) {
    const link = el(doc, "a", "", data.linkLabel || "← Home");
    link.href = data.href;
    top.append(link);
  }
  const category = el(doc, "p", "learn-shared-header__category", data.category || "Lesson");
  top.append(category);
  root.append(top);
  const title = el(doc, "h1", "", data.title || "");
  root.append(title);
  if (data.objective) root.append(el(doc, "p", "learn-shared-header__objective", data.objective));
  const metadata = [data.difficulty, data.duration].filter(Boolean).join(" · ");
  if (metadata) root.append(el(doc, "p", "learn-shared-header__meta", metadata));
  return root;
}

export function createAudioToolbar({container, initialRate = "0.8", onRateChange = () => {}, onStop = () => {}, doc = document}) {
  container.replaceChildren();
  container.classList.add("learn-audio-toolbar");
  const label = el(doc, "label", "", "Audio speed");
  const select = el(doc, "select");
  select.id = "rate";
  select.setAttribute("aria-label", "Audio speed");
  for (const [value, name] of [["0.6", "0.6× · Slow"], ["0.8", "0.8× · Gentle"], ["1", "1.0× · Normal"]]) {
    const option = el(doc, "option", "", name);
    option.value = value;
    option.selected = value === String(initialRate);
    select.append(option);
  }
  select.addEventListener("change", () => onRateChange(select.value));
  label.append(select);
  const stop = el(doc, "button", "secondary", "■ Stop audio");
  stop.id = "stop";
  stop.type = "button";
  stop.addEventListener("click", () => onStop());
  const status = el(doc, "p", "learn-audio-toolbar__status", "Tap ▶ to listen, then repeat aloud.");
  status.id = "status";
  status.setAttribute("role", "status");
  status.setAttribute("aria-live", "polite");
  container.append(label, stop, status);
  return {
    rate: select, stop, status,
    setState(state, message) { status.dataset.state = state; status.textContent = message; }
  };
}

export function createPhraseCard(item, {onPlay, audioBaseURL, audioPath, speaker, speakerRole, className = "", showContext = true, audioPresentation = "text"} = {}, doc = document) {
  const phrase = normalizePhrase(item);
  const root = el(doc, "article", `learn-phrase-card lesson-row ${className}`.trim());
  if (speakerRole) root.dataset.speakerRole = speakerRole;
  const copy = el(doc, "div", "learn-phrase-card__copy");
  if (speaker) copy.append(el(doc, "span", "learn-phrase-card__speaker speaker", speaker));
  const script = el(doc, "h3", "", phrase.kannada);
  script.lang = "kn";
  copy.append(script);
  const roman = el(doc, "p", "learn-phrase-card__roman romanized", phrase.roman);
  roman.dataset.roman = "";
  const english = el(doc, "p", "learn-phrase-card__meaning meaning", phrase.english);
  english.dataset.english = "";
  copy.append(roman, english);
  if (showContext && phrase.context) copy.append(el(doc, "p", "learn-phrase-card__context hint", phrase.context));
  root.append(copy);
  const path = audioPath || phrase.audio;
  const audioURL = resolveAssetURL(path, audioBaseURL || doc.baseURI);
  if (audioURL && typeof onPlay === "function") {
    const iconOnly = audioPresentation === "icon";
    const button = el(doc, "button", `learn-phrase-card__audio${iconOnly ? " learn-phrase-card__audio--icon" : ""}`, iconOnly ? "▶" : "▶ Listen");
    button.type = "button";
    button.setAttribute("aria-label", `Play ${phrase.english || phrase.kannada}`);
    if (iconOnly) button.setAttribute("data-playback-state", "idle");
    let playbackRequest = 0;
    button.addEventListener("click", async () => {
      const request = ++playbackRequest;
      if (iconOnly) {
        button.setAttribute("data-playback-state", "playing");
        button.setAttribute("aria-label", `Replay ${phrase.english || phrase.kannada}, currently playing`);
      }
      try {
        await onPlay(item, root, audioURL);
      } catch {
        // Playback failures are reported by the lesson's audio controller.
      } finally {
        if (iconOnly && request === playbackRequest) {
          button.setAttribute("data-playback-state", "idle");
          button.setAttribute("aria-label", `Play ${phrase.english || phrase.kannada}`);
        }
      }
    });
    root.append(button);
  }
  const comparisons = [["bn", "বাংলা", phrase.bengali], ["hi", "हिन्दी", phrase.hindi]].filter(([, , value]) => value);
  if (comparisons.length) {
    const bridge = el(doc, "details", "learn-phrase-card__bridge");
    bridge.append(el(doc, "summary", "", "Compare with languages you know"));
    for (const [lang, label, value] of comparisons) {
      const line = el(doc, "p");
      const strong = el(doc, "strong", "", `${label}: `);
      const text = el(doc, "span", "", value);
      text.lang = lang;
      line.append(strong, text);
      bridge.append(line);
    }
    root.append(bridge);
  }
  return root;
}

export function createConversationCard(turns, {onPlay, audioBaseURL, audioPath = turn => turn.audio || ""} = {}, doc = document) {
  const root = el(doc, "div", "learn-shared-conversation");
  root.setAttribute("aria-label", "Conversation");
  turns.forEach(turn => root.append(createPhraseCard(turn, {
    onPlay, audioBaseURL, audioPath: audioPath(turn),
    speaker: turn.speaker,
    speakerRole: turn.speakerRole || (/^(you|learner|me)$/i.test(turn.speaker || "") ? "learner" : "other"),
    className: "learn-conversation-turn",
    showContext: false,
    audioPresentation: "icon"
  }, doc)));
  return root;
}

export function createSentencePattern(segments, {explanation = ""} = {}, doc = document) {
  const root = el(doc, "div", "learn-pattern");
  const list = el(doc, "div", "learn-pattern__segments");
  list.setAttribute("aria-label", "Sentence segments");
  for (const segment of segments) {
    const item = el(doc, "div", "learn-pattern__segment");
    if (segment.role) item.dataset.role = segment.role;
    const script = el(doc, segment.href ? "a" : "span", "", segment.kannada || "");
    script.lang = "kn";
    if (segment.href) script.href = segment.href;
    item.append(script);
    if (segment.roman) { const roman = el(doc, "span", "", segment.roman); roman.dataset.roman = ""; item.append(roman); }
    if (segment.meaning) item.append(el(doc, "small", "", segment.meaning));
    if (segment.label) item.append(el(doc, "small", "", segment.label));
    list.append(item);
  }
  root.append(list);
  if (explanation) root.append(el(doc, "p", "learn-pattern__explanation", explanation));
  return root;
}

export function createSectionNavigation(items, {label = "Lesson sections", doc = document} = {}) {
  const nav = el(doc, "nav", "learn-section-nav");
  nav.setAttribute("aria-label", label);
  for (const item of items) {
    if (!item.href || (item.href.startsWith("#") && !doc.getElementById(item.href.slice(1)))) continue;
    const link = el(doc, "a", "", item.label);
    link.href = item.href;
    nav.append(link);
  }
  return nav;
}

export function createQuizQuestionFrame({index, total, question, content}, doc = document) {
  const root = el(doc, "section", "learn-quiz-question quiz-item");
  root.append(el(doc, "p", "learn-quiz-question__label", `Question ${index + 1} of ${total}`));
  if (question) root.append(el(doc, "p", "", question));
  root.append(content);
  return root;
}
