[![make.fun · best-turn-based-tactics-game-20261213-1600](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600) [![rank](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/y1923583740-gif/tactics-game-20261213/rank.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600) [![reward](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/y1923583740-gif/tactics-game-20261213/reward.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)

# Ember Banner Tactics

A complete, original turn-based tactics game for make.fun's **"Make the best
turn-based tactics game"** bounty ($100). Static files only, plays offline in a
desktop browser: open `game/index.html`.

**One line:** three heroes — a knight, an archer and a cleric — out-position an
ash warband across three hand-built battlefields where forest is cover and
high ground hits harder, ending in a boss fight against Warlord Vex.

## How to play

- **Squad:** Ser Brann (melee knight, Shield Bash stuns), Wren (archer, range
  2–3, Piercing Shot ignores cover) and Sister Lio (cleric, heals allies or
  smites foes, Radiant Nova heals the squad). Each hero may move once and act
  once per turn, in any order.
- **Controls:** click a hero, click a blue tile to move (path preview on
  hover), click a red-ringed enemy to attack — the forecast line shows damage
  and hit chance before you commit. Keyboard: `1–3` / `Tab` select, arrows +
  `Enter` confirm, `Q` skill, `E` end turn, `Esc` cancel, `M` mute, `R`
  restart.
- **Terrain matters:** forest gives the defender −2 damage taken and −15% to
  be hit but costs 2 movement to enter; hills give the attacker +2 damage;
  rocks and water block movement. Melee defenders counterattack, critical
  hits shake the screen, damage floats over every blow.
- **Enemy AI:** brutes, stingers, hexers (their hits weaken your damage) and
  the warlord evaluate every reachable tile and target — they take kills,
  prefer soft targets, seek cover and high ground, and advance when they
  cannot reach you. Stunned enemies skip their turn.
- **Campaign:** three battles (Ember Ford → Ashen Grove → Bannerfall Keep)
  with growing warbands; heroes rest and recover fully between battles. Score for damage, kills, healing and fast clears; best
  score kept in localStorage.
- **Sound:** synthesised WebAudio, no audio files — sword, bow, magic, heal
  arpeggios, turn horns and victory fanfare.

## Run / hand in

- Play: open `game/index.html`, or serve the folder with any static server.
- Hand-in program (Node 22): `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`
  copies `game/` and `screenshots/` out and writes `dossier.json` with the
  vendored make.fun library (`vendor/makefun-game.ts`, copied unchanged).

MIT licensed. Original idea, art, sounds and names; no network requests.
