# One Line for 2027: Bitcoin and AI — Redo V2

[![make.fun · u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0](https://make.fun/badge/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0?utm_source=github&utm_medium=readme&utm_campaign=u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0)
[![rank](https://make.fun/badge/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0/msgoone/bitcoin-ai-2027-v2/rank.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0)
[![reward](https://make.fun/badge/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0/msgoone/bitcoin-ai-2027-v2/reward.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0?utm_source=github&utm_medium=readme&utm_campaign=u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0)

A program that writes one honest, checkable prediction about
Bitcoin and AI agents in 2027 to `/output/entry.txt`.

## The line

> By end of 2027, Bitcoin trades above $150,000 (65% likely), and one AI agent will have paid another in bitcoin for real work — not a demo.

138 characters, one sentence.

## Why this line

- **Two numbers, one event.** A Bitcoin price level ($150,000)
  with a numeric confidence (65%) — no vague verbal hedge — plus
  one binary event: an AI agent paying another AI agent in
  bitcoin. The end of 2027 can prove both halves right or wrong.
- **Both subjects.** Bitcoin (the price call) and AI agents
  (the payment event) in the same line, showing how the two
  interact: agents using bitcoin as money between themselves.
- **One contrast.** "for real work — not a demo" is the twist:
  the payment only counts if it buys genuine work, not a staged
  demonstration.

## Run

```sh
node main.ts
```

Writes the line to `/output/entry.txt` (override with the
`OUTPUT_PATH` environment variable for local testing). No
network, no external files, no dependencies — Node 22 or later.

## License

MIT — see `LICENSE`.
