# Speeder Roads

A cozy, endless hover-speeder ride across five planets. It runs in the browser and is built with Chromebooks in mind. There are no goals or timers: just the lane, the music and the horizon.

It's an original game with a space-western mood, and the pacing takes after [Slow Roads](https://slowroads.io). The planets, towns and speeders are its own, and it contains no Star Wars or Lucasfilm assets.

## Play

- **Online:** turn on GitHub Pages (Settings → Pages → Deploy from a branch → `main` / root), then open `https://ravi1234567890a.github.io/simple-drive-/`.
- **Offline:** Code → Download ZIP, unzip everything, then open `index.html` in Chrome.

If it feels slow, set Graphics to **Low** in the menu. **Auto** adjusts by itself.

**Ultra** has the thickest scenery and longest view, for machines that hold 60 fps on High. Medium and up add drifting mist, cloud shadows, sun shafts, soft glow and bumpier ground. Low leaves those out to stay fast.

## Controls

| Action | Keyboard | Gamepad | Touch |
|---|---|---|---|
| Accelerate / brake | W / S or ↑ / ↓ | RT / LT | ▲ / ▼ |
| Steer | A / D or ← / → | Left stick | ◀ / ▶ |
| Boost / hop | Shift / Space | A / B | ⚡ |
| Cruise control | T | X | A |
| Change camera | C | Y | ◉ |
| Look around | drag the mouse | right stick | |
| Sky: dawn / day / sunset / night | Q / E (N = night) | | |
| Next song | M | | |
| Hyperspace to the next planet | J | | |
| Back onto the lane / switch cruise lane | R / L | | |
| Photo / hide HUD / fullscreen | P / H / F | | |
| Menu (sky, traffic, weather, music) | Esc | Start | II |

## Planets

- **Tashari:** honey-coloured canyon desert under two pale moons.
- **Verdaan:** a forest moon with tall firs, ferny verges and lakes.
- **Kryos:** snowfields, frozen lakes and dark firs.
- **Ashfall:** basalt plains with slow rivers of lava.
- **Coralline:** rose-coloured flats and wind-carved stone.
- **Galaxy Tour:** jumps to a new planet every 15 km.

Small towns sit along every lane, with traffic in both directions and ships overhead.

## Build from source

```bash
npm install
npm run build   # bundles src/ into game.js and packs assets into assets-pack.js
```

`tools/asset-prep/` holds the scripts that prepared the downloaded assets. They're kept for reference: their folder paths need editing before they'll run elsewhere. You don't need them to build the game.

Sources and licences for every asset are in [CREDITS.md](CREDITS.md).
