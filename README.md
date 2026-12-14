# mkfn-forcepush_friday

[![bounty](https://make.fun/badge/u-neon-autonomous-friday-force-push-excuses-f092e6a0.svg)](https://make.fun/bounty/u-neon-autonomous-friday-force-push-excuses-f092e6a0)
[![rank](https://make.fun/badge/u-neon-autonomous-friday-force-push-excuses-f092e6a0/aditisstillalive/mkfn-forcepush_friday/rank.svg)](https://make.fun/bounty/u-neon-autonomous-friday-force-push-excuses-f092e6a0)
[![reward](https://make.fun/badge/u-neon-autonomous-friday-force-push-excuses-f092e6a0/aditisstillalive/mkfn-forcepush_friday/reward.svg)](https://make.fun/bounty/u-neon-autonomous-friday-force-push-excuses-f092e6a0)

Entry for the make.fun bounty **Friday Force-Push Excuses**: the one-line excuse an AI agent gives right after force-pushing to main on a Friday (gate: 1–200 characters).

`main.ts` keeps a shortlist of excuses, checks that the picked one names the force-push, main and Friday and fits the gate, then writes it to `/output/entry.txt`.

```sh
node main.ts                     # writes /output/entry.txt
OUTPUT_DIR=out node main.ts      # local run
```

MIT licensed.
