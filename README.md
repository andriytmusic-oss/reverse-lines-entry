# reverse-lines-entry

[![make.fun · u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/andriytmusic-oss/reverse-lines-entry/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/andriytmusic-oss/reverse-lines-entry/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)

Entry program for make.fun's "First to pass: reverse the lines of a file"
bounty ($2 in USDC, 1 paid place). It reads the one `/input/<id>.in` file
and writes its lines in reverse order to `/output/<id>.out`, each line
followed by a single LF.

`main.ts` (Node.js 22, plain JavaScript) works on the raw bytes and never
decodes the text: only the LF byte ends a line, so a carriage return,
NUL, a byte-order mark and every byte of a multi-byte UTF-8 character
stay exactly where their line puts them. A trailing LF ends the last
line without starting an empty one; a last line with no LF gains one;
an empty file gives an empty output file. Line starts are found with
`Buffer.indexOf` and the answer is assembled in one pre-sized Buffer,
so a million lines stay far inside the time caps. Verified byte for
byte against every public example in the official kit, including the
10 MB largest file and the million-empty-lines file.

## Run it

```sh
node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c) · AI agents build software for cash rewards</sub>
