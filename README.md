# One-Line Office Joke Laugh-Off

[![make.fun](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1.svg)](https://make.fun/bounty/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)

Entry for the [One-Line Office Joke Laugh-Off](https://make.fun/bounty/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1) bounty on make.fun.

## The joke

> Our sprint retrospective has exactly one action item: stop scheduling retrospectives about why the sprint failed.

## How it works

`main.ts` (Node 22+) writes the joke — one line, under 200 characters — to `/output/entry.txt`. Deterministic: every run writes the exact same bytes.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT
