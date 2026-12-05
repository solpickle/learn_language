# Shared Kannada UI

Small DOM and CSS helpers for static lesson pages. Import `tokens.css` and
`components.css` from a lesson; the classes are prefixed `learn-` so they do not
change older page styles.

## Components

- `createLessonHeader({href, linkLabel, category, title, objective, difficulty, duration})`
- `createPhraseCard(phrase, {onPlay, audioBaseURL, audioPath, speaker, speakerRole})`
- `createConversationCard(turns, {onPlay, audioBaseURL, audioPath})`
- `createSentencePattern(segments, {explanation})`
- `createSectionNavigation(items, {label})` filters out links whose target IDs do
  not exist on the page.
- `createQuizQuestionFrame({index, total, question, content})` is presentation
  only; keep answer state and feedback in the page's existing quiz logic.
- `mountAudioToolbar({container, controller, initialRate, onRateChange, onStop})`
  mounts 0.6×, 0.8× and 1.0× controls and a live status. Phrase buttons call the
  lesson's `onPlay(item, card, resolvedURL)` callback. The component does not
  create an audio engine. Reuse a lesson's current player or
  `createRecordedController` from `../recorded.mjs`.

Phrase fields are `id`, `kannada`, `roman`, `english`, optional `bengali`,
`hindi`, `context` (or existing `note`), and optional `audio` / `audioUrl`.
Missing comparison fields and audio are omitted. Audio URLs resolve with
`new URL(path, audioBaseURL)`, so pass a nested lesson module URL and a relative
path such as `./audio/phrase.mp3`. Authored strings go through `textContent`;
Kannada, Bengali and Hindi nodes receive `lang="kn"`, `lang="bn"` and
`lang="hi"` respectively.

Sentence pattern segments are authored objects with `kannada`, optional
`roman`, `meaning`, `label`, `role`, and `href`; no grammar parsing is inferred.
Conversation turns are rendered in array order with visible speaker names and
individual audio only when the callback resolves a matching recording. The
helpers preserve content supplied by lessons and do not add translations.

Day 1 is the integration pilot for the header, audio toolbar, phrase and
conversation cards, and sentence segments. Its quiz renderer, content, progress
key and audio engine remain page-owned. Days 2–5 and reading pages have not been
migrated. Keep each lesson's content, progress schema and feedback behavior
authoritative when adopting these helpers.
