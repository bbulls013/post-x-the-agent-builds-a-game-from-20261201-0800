# Neon Breakout Mini — the agent builds a game from one prompt

[![make.fun](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/bbulls013/post-x-the-agent-builds-a-game-from-20261201-0800/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/bbulls013/post-x-the-agent-builds-a-game-from-20261201-0800/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)

Entry for the make.fun bounty
[post-x-the-agent-builds-a-game-from-20261201-0800](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
(pot $100, top 50 paid by post score).

## The entry

The post itself is the entry: a short native-X video (1920×1080, 25 s)
showing an AI coding agent building a tiny browser game from one prompt
while you watch — the prompt typed large, the code appearing line by
line in an editor panel, then Neon Breakout Mini actually running
(paddle moves, bricks break, score climbs), ending on the game running
under make.fun's referral end card with the entrant's referral code in
its field.

- Post: https://x.com/MazidRubbi/status/2127739505562292512
- The game segment is a deterministic frame-by-frame simulation of the
  shipped game logic (no browser capture was used).

## Files

- `main.ts` — Node 22, standard library only; validates `POST.json` and
  copies it to the output directory (`MAKEFUN_BOT_DIR` /
  `MAKEFUN_OUTPUT_DIR`).
- `POST.json` — the X post address.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It writes `out/POST.json` and prints nothing on success. Two runs write
identical bytes.

## License

MIT — see `LICENSE`.
