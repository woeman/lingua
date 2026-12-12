# Content packs

Each file holds one Markdown table. The first table row is the header. Rows with an empty first cell are skipped.

## Word packs: `content/<lang>/vocab-NN.md`

Four columns, always in this order:

| target | kana | romanization | english |
|---|---|---|---|
| 米饭 |  | mǐfàn | rice |
| ご飯 | ごはん | gohan | rice / meal |
| ekmek |  |  | bread |

- `kana`: Japanese only (the reading of the word in hiragana/katakana). Leave empty for other languages.
- `romanization`: pinyin with tone marks for Mandarin, Hepburn romaji for Japanese, empty for Turkish.
- `english`: short meaning, 1–4 words. Words already in the app are ignored if repeated.

## Sentence packs: `content/<lang>/sentences-NN.md`

Three columns. Split the sentence into the tiles the learner will tap, with ` / ` between tiles, and split the romanization the same way so each tile gets its reading.

| tiles | romanization | english |
|---|---|---|
| 我 / 想 / 喝 / 茶 | wǒ / xiǎng / hē / chá | I want to drink tea |
| おちゃ / を / のみます | ocha / o / nomimasu | I drink tea |
| Ben / çay / içiyorum |  | I'm drinking tea |

- Japanese sentence tiles are written in kana.
- Turkish leaves the romanization column empty.
- Keep sentences to 3–7 tiles, everyday topics.
