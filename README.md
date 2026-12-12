# Lingua

A phone-first language app for short daily practice. One button starts today's session (about 5 minutes); a streak keeps count.

## What's in it

- **Numbers ladder** (the arithmetic-style drill): numbers 1–20, numbers to 100, pairs, trios, adding, taking away, times tables (to 12 × 12), mixed. Each step mixes four kinds of question:
  - see the digits, build the words from tiles
  - hear it, type the digits
  - see a sum, pick the answer in the target language
  - say the whole formula aloud, then check (with an optional microphone check where the browser supports it)
  Get 12 of the last 15 right to unlock the next step.
- **Words** with spaced repetition (6 new words a day; reviews come back after 1, 2, 4, 8, 16… days).
- **Script**: Mandarin tones and characters, Japanese hiragana, Turkish letters.
- **Listening**: hear a word, pick its meaning.
- **Sentences**: build a sentence from word tiles.

Full languages: Mandarin, Japanese, Turkish. Numbers only (for now): Indonesian, Korean (Sino-Korean numbers), Vietnamese.

Sound uses the phone's own text-to-speech voices. Progress is saved on the device (localStorage).

## Adding content

Extra word and sentence sets are Markdown files in `content/<lang>/`, numbered from 01:

- `content/zh/vocab-01.md`, `content/zh/vocab-02.md`, …
- `content/zh/sentences-01.md`, …

The app loads them in order until a number is missing, so don't skip a number. Language folders: `zh`, `ja`, `tr`, `id`, `ko`, `vi`. Indonesian, Korean and Vietnamese turn from numbers-only into full languages once they have a word pack. Format: see `content/README.md`.

## Files

- `index.html`, `css/app.css`
- `js/numbers.js` – number words and formulas for each language
- `js/data.js` – built-in words, sentences and script sets
- `js/app.js` – the app
