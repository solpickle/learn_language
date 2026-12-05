# Survive in Bengaluru — Learn Kannada

A mobile-first Kannada learning app for adults who want to communicate in everyday Bengaluru situations. The learning path starts with listening and speaking through practical conversations; reading Kannada supports that goal without being a prerequisite.

The app is static HTML, CSS, and vanilla JavaScript ES modules. It uses GitHub Pages, browser-local progress, and committed Kannada MP3 recordings. No backend, account, or runtime TTS service is needed.

Shared, scoped UI helpers and the permanent Fresh Botanical color tokens for lesson headers, audio controls, phrase and chat-style conversation cards, patterns, section links and quiz framing live in [shared/](shared/). Home, Day 1 and Day 2 use the shared theme. Day 2 is the first later lesson migrated to the common numbered activity structure; Days 3–5 retain their existing lesson layouts until their planned redesign steps.

Day 2 now teaches wants, availability and polite requests through a café conversation, sentence patterns, a small controlled vocabulary substitution exercise, five question-and-reply pairs, listening practice and a real-world mission. The user's earlier Day 2 dialogue, story, quiz, recordings and browser-local completion state remain available. Reusable vocabulary illustrations live in `assets/illustrations/vocabulary/` and are copied by the Pages workflow. See [ROADMAP.md](ROADMAP.md) for the current unmerged status.

## Available learning material

- Daily lessons: [Day 1](day-1/) through [Day 5](day-5/).
- Conversation practice in the Day 5 scenarios.
- [Read Kannada](read/) for sight words and recognition practice.
- [Kannada Alphabet](alphabet/) for letters and vowel combinations.
- [Kannada Numbers](numbers/) for digits, spoken numbers, and counting.
- Home dashboard with saved progress, a recorded survival phrase, and direct navigation.

Building blocks, bilingual articles, and expanded practice are planned, not yet available. Kannada wording, romanization, and generated pronunciation continue to need fluent-speaker review.

Serve the repository root over HTTP and open `/kanada/`. Run `node --test kanada/tests/*.test.mjs`. See [dev_setup.md](dev_setup.md), the historical [plan.md](plan.md), and the active [ROADMAP.md](ROADMAP.md).
