# Grok prompts for Lingua packs

Four prompts to run side by side, one per Grok chat. Each saves to its own branch; Claude checks and merges it into main.

## Grok 1: Mandarin

```
In my GitHub repo woeman/lingua, create a branch named grok/lingua-zh-01 from main. Add these two files to that branch, one file per commit, with the commit message "Lingua: <file name>". Use these exact paths, because the app reads them from there.

1. content/zh/vocab-01.md
One Markdown table. First row exactly: | target | kana | romanization | english |
Second row exactly: |---|---|---|---|
Then 60 rows of everyday Mandarin words: food, travel, time, family, home, work, feelings, weather. Simplified characters, kana column empty, romanization in pinyin with tone marks (mǐfàn). English is 1 to 4 words. Leave out these, which the app already has: 你好 谢谢 是 不 请 对不起 水 茶 咖啡 米饭 面包 我 你 他 我们 吃 喝 去 来 看 想 有 好 大 小 今天 明天 昨天 现在 人 朋友 妈妈 爸爸 家 学校 书 钱 多少 哪里 什么 谁 猫 狗 早上 晚上 老师 热

2. content/zh/sentences-01.md
One Markdown table. First row exactly: | tiles | romanization | english |
Second row exactly: |---|---|---|
Then 30 short everyday sentences, 3 to 7 tiles each, using words from the app and from your vocab file. Split each sentence into the tiles a learner taps, with " / " between tiles. Split the pinyin the same way, so each tile has its reading.

Put nothing else in the files except an optional heading line at the top.

After each commit, open that file on GitHub on the branch and check its size. A full vocab file is well over 2 KB and a sentences file over 1 KB. If a file shows under 1 KB, looks empty, or you aren't sure it saved, paste that file's full contents here in a code block with its path above it, then carry on.

When you're done, list each path with its size and row count.
```

## Grok 2: Japanese

```
In my GitHub repo woeman/lingua, create a branch named grok/lingua-ja-01 from main. Add these two files to that branch, one file per commit, with the commit message "Lingua: <file name>". Use these exact paths, because the app reads them from there.

1. content/ja/vocab-01.md
One Markdown table. First row exactly: | target | kana | romanization | english |
Second row exactly: |---|---|---|---|
Then 60 rows of everyday Japanese words: food, travel, time, family, home, work, feelings, weather. Target as normally written (kanji where usual), kana column is its reading in hiragana or katakana, romanization in Hepburn with macrons (gakkō). English is 1 to 4 words. Leave out these, which the app already has: こんにちは ありがとう はい いいえ おねがいします すみません 水 お茶 コーヒー ご飯 パン 私 あなた 食べる 飲む 行く 来る 見る 欲しい いい 大きい 小さい 今日 明日 昨日 今 人 友達 母 父 家 学校 本 お金 いくら どこ 何 誰 猫 犬 朝 夜 先生 暑い

2. content/ja/sentences-01.md
One Markdown table. First row exactly: | tiles | romanization | english |
Second row exactly: |---|---|---|
Then 30 short everyday sentences, 3 to 7 tiles each, using words from the app and from your vocab file. Split each sentence into the tiles a learner taps, with " / " between tiles. Write the tiles in kana and split the romaji the same way, so each tile has its reading.

Put nothing else in the files except an optional heading line at the top.

After each commit, open that file on GitHub on the branch and check its size. A full vocab file is well over 2 KB and a sentences file over 1 KB. If a file shows under 1 KB, looks empty, or you aren't sure it saved, paste that file's full contents here in a code block with its path above it, then carry on.

When you're done, list each path with its size and row count.
```

## Grok 3: Turkish

```
In my GitHub repo woeman/lingua, create a branch named grok/lingua-tr-01 from main. Add these two files to that branch, one file per commit, with the commit message "Lingua: <file name>". Use these exact paths, because the app reads them from there.

1. content/tr/vocab-01.md
One Markdown table. First row exactly: | target | kana | romanization | english |
Second row exactly: |---|---|---|---|
Then 60 rows of everyday Turkish words: food, travel, time, family, home, work, feelings, weather. Kana and romanization columns empty. English is 1 to 4 words. Leave out these, which the app already has: merhaba, teşekkürler, evet, hayır, lütfen, özür dilerim, su, çay, kahve, pilav, ekmek, ben, sen, o, biz, yemek, içmek, gitmek, gelmek, görmek, istemek, var, iyi, büyük, küçük, bugün, yarın, dün, şimdi, insan, arkadaş, anne, baba, ev, okul, kitap, para, ne kadar, nerede, ne, kim, kedi, köpek, sabah, gece, öğretmen, sıcak

2. content/tr/sentences-01.md
One Markdown table. First row exactly: | tiles | romanization | english |
Second row exactly: |---|---|---|
Then 30 short everyday sentences, 3 to 7 tiles each, using words from the app and from your vocab file. Split each sentence into the tiles a learner taps, with " / " between tiles. Leave the romanization column empty.

Put nothing else in the files except an optional heading line at the top.

After each commit, open that file on GitHub on the branch and check its size. A full vocab file is well over 2 KB and a sentences file over 1 KB. If a file shows under 1 KB, looks empty, or you aren't sure it saved, paste that file's full contents here in a code block with its path above it, then carry on.

When you're done, list each path with its size and row count.
```

## Grok 4: Indonesian, Korean and Vietnamese

```
In my GitHub repo woeman/lingua, create a branch named grok/lingua-id-ko-vi-01 from main. Add these six files to that branch, one file per commit, with the commit message "Lingua: <file name>". Use these exact paths, because the app reads them from there:

content/id/vocab-01.md and content/id/sentences-01.md (Indonesian)
content/ko/vocab-01.md and content/ko/sentences-01.md (Korean)
content/vi/vocab-01.md and content/vi/sentences-01.md (Vietnamese)

Each vocab file:
One Markdown table. First row exactly: | target | kana | romanization | english |
Second row exactly: |---|---|---|---|
Then 60 rows of the most useful beginner words, starting with the basics (hello, thank you, yes, no, please, sorry, water, tea, coffee, rice, bread, I, you, we, eat, drink, go, come, see, want, have, good, big, small, today, tomorrow, yesterday, now, person, friend, mother, father, house, school, book, money, how much, where, what, who, cat, dog, morning, night, teacher, hot), then food, travel, time, family and feelings. English is 1 to 4 words. The kana column is always empty.
- Indonesian: romanization empty.
- Korean: target in hangul, romanization in Revised Romanization (hakgyo).
- Vietnamese: target with full tone marks (cà phê), romanization empty.

Each sentences file:
One Markdown table. First row exactly: | tiles | romanization | english |
Second row exactly: |---|---|---|
Then 30 short everyday sentences, 3 to 7 tiles each, using words from that language's vocab file. Split each sentence into the tiles a learner taps, with " / " between tiles. Korean: polite -요 style, and split the romanization the same way so each tile has its reading. Indonesian and Vietnamese: leave romanization empty.

Put nothing else in the files except an optional heading line at the top.

After each commit, open that file on GitHub on the branch and check its size. A full vocab file is well over 2 KB and a sentences file over 1 KB. If a file shows under 1 KB, looks empty, or you aren't sure it saved, paste that file's full contents here in a code block with its path above it, then carry on.

When you're done, list each path with its size and row count.
```
