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

## Speak (Lingua Live)

A **Speak** button on the home screen, and **Now say them out loud** after a session, open [Lingua Live](https://lingua-live-1.ai.studio) in a new tab. They stay hidden until this device opens Lingua once with `#speak=on` at the end of the address, for example `index.html#speak=on`. That flag is stored in localStorage as `lingua-speak`, separate from progress (`lingua-v1`). Open Lingua with `#speak=off` at the end of the address to hide the buttons again.

Lingua Live reads the language and practice words from the address, for example `https://lingua-live-1.ai.studio/#lang=tr&words=su,ekmek`. `lang` is `zh`, `ja`, `tr`, `id`, `ko`, or `vi`. `words` is up to 8 words in the language being learned, each URL-encoded and separated by commas. Home uses words due for review first, then words already met. The results button uses the words from that session, missed ones first. Words that contain a comma are skipped. If there are no words yet, the `words` part is left off. Opening Lingua Live does not change progress or the streak.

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
