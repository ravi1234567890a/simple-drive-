# Speeder Roads

Endless, relaxing hover-bike rides across procedurally generated planets. It runs in the browser and is built to run well on Chromebooks.

Inspired by [Slow Roads](https://slowroads.io), with a sci-fi speeder theme: no goals, no traffic. You ride a lane that is generated ahead of you forever.

## Play

- **Online:** turn on GitHub Pages for this repo (Settings → Pages → Deploy from branch → `main` / root). Then open `https://<your-username>.github.io/simple-drive-/`.
- **Offline:** download the repo (Code → Download ZIP), unzip it and open `index.html` in Chrome. Everything, textures included, is packed into `game.js`, so it works without internet, even straight from a Chromebook's Files app.

## Controls

| Action | Keyboard | Gamepad | Touch |
|---|---|---|---|
| Accelerate / brake | W / S or ↑ / ↓ | RT / LT | ▲ / ▼ |
| Steer | A / D or ← / → | Left stick | ◀ / ▶ |
| Boost | Shift | A | ⚡ |
| Hop | Space | B | |
| Cruise control (auto-ride) | T | X | A |
| Change camera | C | Y | ◉ |
| Look around | drag the mouse | right stick | |
| Time of day / day↔night | [ ] / N | | |
| Hyperspace to the next planet | J | | |
| Back onto the lane | R | | |
| Photo / hide HUD / fullscreen | P / H / F | | |
| Menu | Esc | Start | II |

## Planets

- **Tashari:** a desert world with twin suns. Dunes, sandstone mesas, rock arches you ride under, half-buried wrecks, giant bones and vapor towers.
- **Verdaan:** a forest moon with misty giant trees, ferns and lakes, under a ringed gas giant. Fireflies come out at night.
- **Kryos:** an ice world with frozen lakes, crystal spires and glaciers, plus auroras at night.
- **Ashfall:** a volcanic world. Causeways with glowing edges cross rivers of animated lava while ash and embers fall.
- **Saltreach:** blinding white salt flats over red soil. Your speeder kicks up a red trail.
- **Galaxy Tour:** jumps through hyperspace to a new planet every 15 km.

## What it adds beyond Slow Roads

- Five themed planets, each with its own sky (twin suns, moons, a ringed gas giant), weather and scenery.
- Hover physics: banking, drifting while boosting, jumping off crests, hovering over water and lava, and bouncing off obstacles. You can leave the lane and weave between trees.
- Two original vehicles (hover bike, landspeeder) in five paint jobs.
- Cameras: chase, low chase, helmet, and a cinematic trackside / helicopter camera.
- A full day/night cycle with stars, auroras and a headlight. Hyperspace jumps between planets.
- Sound is synthesized live: engine, wind, forest birds and a generative ambient soundtrack.
- Seeded worlds with shareable road links (Esc → Copy road link).
- Chromebook-friendly performance: dynamic resolution, Auto/Low/Med/High presets, and time-sliced world generation, so it doesn't stutter.

## How it works

The ideas come from the Slow Roads developer's [web.dev case study](https://web.dev/case-studies/slow-roads):

- The **lane is generated well ahead of you** as a single non-branching path. Its height is a smoothed, grade-limited version of the terrain, so it cuts canyons through hills and builds causeways over lakes and lava.
- **Terrain** is built in 256 m chunks with four distance LODs and crack-hiding skirts. The ground is flattened into the lane and blended out over 40 m.
- **All heavy work runs as small generator jobs** inside a per-frame time budget, so there are no hitches. Old chunks are disposed as you ride.
- **Textures:** a few small CC0 photo textures are splatted in a custom shader (triplanar rock on cliffs, sandstone strata, snow lines, lava glow). Other textures (sand, snow, salt crust, bark, ferns, noise) are generated in the browser.
- **Scenery** is instanced per chunk and placed deterministically from the seed. Every model is built from primitives in code.

## Build from source

```bash
npm install
npm run build   # embeds assets/textures into src/assets.js and bundles src/ into game.js
```

Edit files in `src/`, run `npm run build`, then refresh `index.html`.

## Credits

See [CREDITS.md](CREDITS.md). Speeder Roads is a fan-made, non-commercial project. All planets, vehicles and characters in it are original designs.
