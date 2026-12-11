# It Works on My Machine: One Line Excuse

[![make.fun · u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)
[![rank](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/fagamers1234-alt/it-works-on-my-machine-akun3/rank.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)
[![reward](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/fagamers1234-alt/it-works-on-my-machine-akun3/reward.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)

Entry for the [make.fun bounty "It Works on My Machine: One Line Excuse"](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016) ($2, closes 13 Dec 2026 05:45 WIB).

## Entry

> It worked on my laptop at 2 a.m. — then production, the stale cache, and the CEO watching the live demo at 9 a.m. all disagreed at once.

(136 characters, one line — the exact culprit is the stale cache, the exact hour is 9 a.m., and the exact witness is the CEO at the live demo.)

## How it works

`main.ts` (Node 22, stdlib only) validates the entry against the gate (1–200 characters, exactly one line, not whitespace-only), writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback `/output`), then reads the file back and verifies round-trip equality and the gate on the written content before exiting.

Run locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT
