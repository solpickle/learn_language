# Survive in Bengaluru — Learn Kannada

A mobile-first Kannada learning app for adults who want to communicate in everyday Bengaluru situations. The learning path starts with listening and speaking through practical conversations; reading Kannada supports that goal without being a prerequisite.

The app is static HTML, CSS, and vanilla JavaScript ES modules. It uses GitHub Pages, browser-local progress, and committed Kannada MP3 recordings. No backend, account, or runtime TTS service is needed.

Shared, scoped UI helpers for lesson headers, audio controls, phrase and conversation cards, patterns, section links and quiz framing live in [shared/](shared/). Day 1 is the integration pilot; other pages retain their existing rendering until individually migrated.

## Available learning material

- Daily lessons: [Day 1](day-1/) through [Day 5](day-5/).
- Conversation practice in the Day 5 scenarios.
- [Read Kannada](read/) for sight words and recognition practice.
- [Kannada Alphabet](alphabet/) for letters and vowel combinations.
- [Kannada Numbers](numbers/) for digits, spoken numbers, and counting.
- Home dashboard with saved progress, a recorded survival phrase, and direct navigation.

Building blocks, bilingual articles, and expanded practice are planned, not yet available. Kannada wording, romanization, and generated pronunciation continue to need fluent-speaker review.

Serve the repository root over HTTP and open `/kanada/`. Run `node --test kanada/tests/*.test.mjs`. See [dev_setup.md](dev_setup.md), the historical [plan.md](plan.md), and the active [ROADMAP.md](ROADMAP.md).
