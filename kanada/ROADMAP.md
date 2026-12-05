# Survive in Bengaluru — V2 roadmap

Step 01 is complete when its implementation and acceptance checks pass. All other steps are planned.

## Phase A — Application redesign

- [x] Step 01: Homepage redesign and V2 foundation (merged in PR #31; automated tests and GitHub Pages deployment passed; browser viewport checks covered 360px, 390px, 430px and desktop widths. Physical phone review remains manual).
- [x] Step 02: Shared UI components (shared tokens, scoped components and Day 1 pilot implemented; 56 automated tests pass; local browser checks covered 320px, 360px, 390px, 430px, 768px and 1280px, including navigation and recorded phrase playback. Physical phone/touch review and fluent-speaker review remain manual; other lesson pages are not migrated).
- [x] Step 03: Day 1 conversation-first redesign (merged in [PR #33](https://github.com/solpickle/learn_language/pull/33) as `2c52cfd9e93594a3e93f88babc54c10590982a67`; [GitHub Pages run 47488380192](https://github.com/solpickle/learn_language/actions/runs/47488380192) succeeded. Shared chat-style conversation refinement merged in [PR #35](https://github.com/solpickle/learn_language/pull/35) as `368117da2d4ea5aa4ead7d99d4fd6df845b5d086`; [Pages run 47495252373](https://github.com/solpickle/learn_language/actions/runs/47495252373) succeeded. Days 2–5 can reuse this shared dialogue presentation without revisiting component architecture; their existing pages are not migrated. Physical phone/touch and fluent-speaker reviews remain pending).
- [ ] Step 04: Day 2 update. [PR #37](https://github.com/solpickle/learn_language/pull/37) merged as `211921106405a6c32302de9f4f472ef22621b537`; [GitHub Pages run 47552482844](https://github.com/solpickle/learn_language/actions/runs/47552482844) succeeded. Live smoke checks passed for Day 2 conversation audio, all 12 sentence-builder states, quiz feedback/reset/restoration, progress state and SVG illustrations. A final Warm Heritage audit found remaining legacy-green controls on Home and Day 1; the color-only cleanup is on `fix/warm-heritage-home-day1-controls` and has passed local checks, but is not merged or deployed yet. Keep Step 04 in progress until that cleanup is live. Fluent-speaker and physical-phone reviews remain manual. Step 05 has not started.
- [ ] Step 05: Day 3 update.
- [ ] Step 06: Day 4 update.
- [ ] Step 07: Day 5 update.

## Phase B — Language building blocks

- [ ] Step 08: Pronouns.
- [ ] Step 09: Common verbs — essential forms.
- [ ] Step 10: Common verbs — tense and negative forms.
- [ ] Step 11: Question words.
- [ ] Step 12: Essential sentence patterns.
- [ ] Step 13: Time and connecting words.
- [ ] Step 14: Interactive sentence builder.

## Phase C — Reading Kannada

- [ ] Step 15: Alphabet improvements.
- [ ] Step 16: Vowel signs through Bengali and Hindi.
- [ ] Step 17: Joined consonants.
- [ ] Step 18: Practical reading and signboards.
- [ ] Step 19: Numbers improvements.

## Phase D — Survival conversations

- [ ] Step 20: Shopping and food.
- [ ] Step 21: Transport and driving.
- [ ] Step 22: Home and apartment.
- [ ] Step 23: Health and emergencies.
- [ ] Step 24: Social Kannada.
- [ ] Step 25: Conversation simulator.

## Phase E — Interesting content and practice

- [ ] Step 26: Bilingual article library.
- [ ] Step 27: Interactive vocabulary.
- [ ] Step 28: Flashcards and spaced repetition.
- [ ] Step 29: Daily revision.
- [ ] Step 30: Progress dashboard.
- [ ] Step 31: Final quality review.
