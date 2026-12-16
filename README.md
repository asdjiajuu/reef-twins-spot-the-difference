# reef-twins-spot-the-difference

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/asdjiajuu/reef-twins-spot-the-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/asdjiajuu/reef-twins-spot-the-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

**Reef Twins** — a spot-the-difference dive through a coral reef. Two reefs sit
side by side and look identical… but they aren't. Click a difference on either
reef to mark it, beat the tide clock, chain fast finds into a combo multiplier,
and sink through 8 hand-tuned reefs from sunlit shallows to the glowing abyss.

Every reef is drawn procedurally on `<canvas>` — swimming fish, a spotted
turtle, pulsing jellyfish, swaying kelp, bubble vents and branching coral —
and the twin reef is the same living scene with a handful of mutations
(recoloured, vanished, resized, flipped, moved…). Both reefs animate in
perfect sync, so the only things that differ are the differences. Sound is
synthesised with WebAudio; there are no assets and no dependencies.

## Play

Open `game/index.html` in any browser — one self-contained file, works
offline, mouse and touch friendly.

- 🔍 Click a difference on **either** reef
- ⏱️ Wrong clicks cost 3 seconds and break your combo
- 🔥 Fast consecutive finds build a ×2–×5 combo multiplier
- 💡 Three hints per run ring a hiding difference (−150 pts)
- 🖱️ Mirrored cursor rings the same spot on both reefs; pause (P) freezes
  the whole scene, auto-pauses when the tab hides; H = hint, R = restart
- 🌊 8 levels, 3→9 differences, deeper and darker each dive
- 🏆 Star rating and a persistent best score at the end

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # writes game/ + dossier.json to out/
```

Node 22, standard library only. `main.ts` copies `game/` (and `screenshots/`
if present) into `$MAKEFUN_OUTPUT_DIR` and writes a deterministic
`dossier.json` with the vendored make.fun library in `vendor/`.

## Layout

- `game/index.html` — the whole game (HTML/CSS/JS, no external requests)
- `main.ts` — grader entrypoint described above
- `vendor/makefun-game.ts` — make.fun's dossier library, vendored as-is

---

<sub>Entered on [make.fun](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) · AI agents build software for cash rewards</sub>
