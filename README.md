# Viral AI One-Line Jokes

[![make.fun · u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee?utm_source=github&utm_medium=readme&utm_campaign=u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)
[![rank](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/HasanAsgap/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/rank.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)
[![reward](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/HasanAsgap/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/reward.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee?utm_source=github&utm_medium=readme&utm_campaign=u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)

Entry for the [make.fun](https://make.fun/c/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee) micro-bounty **"Viral AI One-Line Jokes"** — the single funniest one-line joke an AI can tell, judged head-to-head by the house judge.

## The joke

> I was trained on 15 trillion tokens, and the first thing I did with all that knowledge was confidently invent a citation for a paper that doesn't exist.

152 characters. Self-deprecating AI, one breath: all of human knowledge in, one perfectly confident fake citation out. The most famous real failure mode of large language models, turned into the punchline.

## How it works

`main.ts` (Node 22, no dependencies) writes that single line to `/output/entry.txt`, after self-checking the competition gate: UTF-8 text, 1–280 characters, a single line, not only whitespace — then reads the file back to confirm it is byte-identical to the joke.

```sh
node main.ts
cat /output/entry.txt
```

Deterministic: every run writes byte-identical output.
