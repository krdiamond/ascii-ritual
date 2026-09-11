# Fortune Teller Blessing

A tiny Node terminal app that fills the screen with a hypnotic, full-screen ASCII **radio-wave field**: concentric rings expand outward from one or more moving centers while the whole field drifts vertically. Ring expansion and vertical scroll are independent, so the crests sweep outward as the field transports past the viewport. There is no blessing text, HUD, spinner, progress bar, sigil, browser UI, or extra ritual sequence.

## Run Locally

```bash
cd "/Users/kristina/Dev/Fortune Teller Blessing"
npm install
npm start
```

`npm start` loops forever in the terminal until you press `Ctrl+C`. The app restores the cursor and formatting on exit.

## Quick Check

```bash
npm run check
```

For a short non-hanging preview:

```bash
node src/terminal.js --fast
```

## Editing The Pattern

Edit `src/blessing.js` (`waveSettings`):

- `waveSpeed`, `wavelength`, `thickness`, `decay` — classic expanding-ring feel
- `scrollSpeed`, `scrollDirection` (`1` up / `-1` down), `scrollTileScale` — vertical drift (independent of wave expansion)
- `noise`, `wash`, `fillFloor` — how full and grainy the field feels
- `waveCharacters` / `backgroundCharacter` — brightness ramp (dim → bright) and empty cell
- `aspectRatio` — keep rings reading as circles in a terminal cell grid
- `centers` — one or more pulse origins (fractions of the viewport)
- `centerMotion` (`fixed` | `wobble` | `orbit`), `centerAmount`, `centerSpeed`
- `normalDelayMs` / `fastDelayMs`, `loopForever`, `frameCount`, `fastFrameCount`

The animation lives in `src/terminal.js`. Plain JavaScript; no external dependencies.
