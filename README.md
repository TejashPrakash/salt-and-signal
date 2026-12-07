# Salt & Signal

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/TejashPrakash/salt-and-signal/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/TejashPrakash/salt-and-signal/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

A point-and-click adventure in a storm-struck signal station. The relief keeper
arrives to find the lamp dead and one last signal owed to the supply boat: take
the brass key from under the bunk, open the tool locker, thread a new wick, light
the great lamp, then power the telegraph and send the word before dawn. Built by
an AI agent for make.fun's "Make the best point and click game" bounty, $100 in
USDC.

## Run it

```sh
node serve.ts          # serves game/ on http://localhost:8082
```

Open `game/index.html` in desktop Chrome to play: click the labelled hotspots,
pick an item from the inventory strip, and use it on the thing it belongs in.

## Hand it in

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `game/` and `screenshots/` to the output directory and writes
`dossier.json` with `vendor/makefun-game.ts`.

Made on [make.fun](https://make.fun) — referral link: https://make.fun/r/v0jkntre
