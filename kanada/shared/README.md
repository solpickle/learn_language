# Shared Kannada UI

Small DOM and CSS helpers for static lesson pages. Import `tokens.css` and
`components.css` from a lesson; the classes are prefixed `learn-` so they do not
change older page styles.

## Components

- `createLessonHeader({href, linkLabel, category, title, objective, difficulty, duration})`
- `createPhraseCard(phrase, {onPlay, audioBaseURL, audioPath, speaker, speakerRole})` renders the full-width standalone phrase card with its optional context and text audio button.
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
  `createRecordedController` from `../recorded.mjs`. A lesson should mount one
  toolbar; its `rate`, `stop` and `status` IDs are stable for existing page code.

Conversation turns use a chat-style presentation: the other speaker aligns left
in blue and the learner aligns right in green, at about 85% of the container
width (with wider bubbles on very narrow screens). Each turn has a circular,
44px play control with an accessible name and playing state. The conversation
renderer keeps speaker, Kannada, romanization and English, and omits phrase
context already taught elsewhere. Keep standalone vocabulary and phrase cards
full-width. The full-conversation action remains a separate, full-width,
text-labelled lesson button. Use this distinction as the shared standard for
actual dialogues in Days 1–5.

Phrase fields are `id`, `kannada`, `roman`, `english`, optional `bengali`,
`hindi`, `context` (or existing `note`), and optional `audio` / `audioUrl`.
Missing comparison fields and audio are omitted. Audio buttons also require an
`onPlay` callback. Audio URLs resolve with `new URL(path, audioBaseURL)`;
pass the current lesson module URL and a relative path such as
`./audio/phrase.mp3`. If `audioBaseURL` is omitted, paths resolve from the
current document URL. Authored strings go through `textContent`;
Kannada, Bengali and Hindi nodes receive `lang="kn"`, `lang="bn"` and
`lang="hi"` respectively.

When changing a deployed shared module, update its `?v=` token at importing
lesson modules (and in intermediate shared imports) alongside the lesson app's
script query. This simple version token follows the existing Day 1 cache-bust
convention.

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

## Shared visual identity — Fresh Botanical

`tokens.css` is the source of truth for color across Home and completed shared
lessons. Use a bright warm-white page (`--learn-background`), white cards, charcoal
text, and subtle borders. Reserve moderate botanical green
(`--learn-brand`) for primary actions, links, small accents and audio icons.
Selected navigation uses pale mint with green text. Audio controls sit on a pale
mint surface. Other-speaker chat stays mist blue; learner chat stays soft sage.
Pattern blocks use mist blue, sage, lavender, and muted peach for quantity or
repetition. Use muted amber for missions and practical tips. Reserve stronger
green and muted red for correct and incorrect feedback. Keep focus visible and
high contrast. Use pastel accents sparingly, subtle borders, 12–16px radii,
efficient spacing, and avoid large saturated fills, gradients, heavy shadows,
or unnecessary animation. Verify text and controls meet WCAG AA on their
semantic surfaces.

For future lesson work, reuse these tokens and the shared component styles
instead of adding lesson-specific palette values. Keep the header light, preserve
the blue/green speaker distinction in dialogues, and maintain at least 44px
interactive targets. Existing SVG illustrations should keep their natural
recognizable object colors while fitting the quieter palette.

Use the Day 1 lesson structure as the standard for future daily lessons: compact
activity navigation, numbered journey, conversation, essential phrases,
reusable patterns, replies, practice, mission, and optional Explore More. The
shared conversation component presents the other speaker on the left in blue and
the learner on the right in sage, at about 85% width with the existing narrow
screen allowance. Conversation buttons are circular audio controls; standalone
phrase cards remain full-width with text-labelled audio. Keep Kannada prominent
with romanization and English, and collapse Bengali/Hindi comparisons where
appropriate. Content, recordings, progress and interactions remain lesson-owned.

## Icons and vocabulary illustrations

Functional icons should be small outline marks, inherit `currentColor`, and
carry an accessible name when interactive. Keep tap targets at least 44px. Use
`kanada/assets/illustrations/vocabulary/` for reusable, locally stored SVG
vocabulary art. Use one restrained illustration style and the shared palette;
illustrations are decorative companions to labeled text, not substitutes for
Kannada, romanization, translation or audio. Do not add a remote asset source or
an icon dependency for a few interface controls. Keep the GitHub Pages copy
workflow in sync with any new shared assets.
