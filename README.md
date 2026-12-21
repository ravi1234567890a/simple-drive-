# Speeder Roads

A cozy, endless hover-speeder ride across a galaxy of planets. It's a fan project inspired by Star Wars and by [Slow Roads](https://slowroads.io), and it runs in the browser on Chromebooks.

You ride past desert moisture farms and dome villages, through spaceports, across forest moons, frozen outposts and lava mining colonies. Other speeders share the lane and starships streak overhead. There are no goals or timers: just the lane, the music and the horizon.

All textures, skies, 3D models and music are free CC0 assets downloaded from the web (see [CREDITS.md](CREDITS.md)). The game doesn't generate its own textures.

## Play

- **Online:** turn on GitHub Pages (Settings → Pages → Deploy from branch → `main` / root). Then open `https://<your-username>.github.io/simple-drive-/`.
- **Offline:** download the repo (Code → Download ZIP), unzip it and open `index.html` in Chrome. `assets-pack.js` carries the textures and models, so this works straight from a Chromebook's Files app. Music plays from the `assets/music` folder.

## Controls

| Action | Keyboard | Gamepad | Touch |
|---|---|---|---|
| Accelerate / brake | W / S or ↑ / ↓ | RT / LT | ▲ / ▼ |
| Steer | A / D or ← / → | Left stick | ◀ / ▶ |
| Boost / hop | Shift / Space | A / B | ⚡ |
| Cruise control (rides the lane for you, follows traffic) | T | X | A |
| Change camera | C | Y | ◉ |
| Look around | drag the mouse | right stick | |
| Sky: dawn / day / sunset / night | Q / E (N = night) | | |
| Next song | M | | |
| Hyperspace to the next planet | J | | |
| Back onto the lane / switch cruise lane | R / L | | |
| Photo / hide HUD / fullscreen | P / H / F | | |
| Menu (sky, traffic, weather, music) | Esc | Start | II |

## Planets

- **Tashari:** a desert world with twin suns. It has dome homesteads, moisture towers, wrecked starships, giant bones, rock spires, and towns with spaceports.
- **Verdaan:** a forest moon with tall forests and lakes under a ringed gas giant.
- **Kryos:** an ice world with frozen lakes, snowy pines, ice crystal spires and hangar outposts.
- **Ashfall:** a volcanic world. Causeways with glowing edges cross lava, past mining colonies.
- **Saltreach:** white salt flats over red soil, with lonely outposts and a red trail behind you.
- **Galaxy Tour:** jumps through hyperspace to a new planet every 15 km.

## What Slow Roads taught us, and what we added

From the Slow Roads developer's write-ups:
- The road is planned far ahead, and detail is concentrated in a corridor along it.
- Real photo textures are blended in one ground shader, and scenery is instanced.
- The UI is minimal, with autodrive and sky presets.
- Performance comes first, with adaptive quality settings.

What we added:
- Traffic in both directions. Its density can be changed or turned off, and speeders slow down in towns.
- Ships flying overhead.
- Towns and spaceports along the lane. Slow Roads has none.
- A music radio.
- Hyperspace jumps between planets.

## Build from source

```bash
npm install
npm run build          # bundles src/ into game.js and packs assets into assets-pack.js
```

To re-download and re-process the original assets: run `tools/fetch-assets.sh`, then `python3 tools/process_images.py _src` and `node tools/process-models.mjs _src`. The model processing needs `npm i -D @gltf-transform/core @gltf-transform/extensions @gltf-transform/functions meshoptimizer draco3dgltf sharp`.

## Note

This is a free, non-commercial fan project. Star Wars is a trademark of Lucasfilm Ltd. This project isn't affiliated with or endorsed by Lucasfilm or Disney. It uses no Lucasfilm assets: the ships, vehicles, buildings and worlds are CC0 community models in a Star Wars–like style.
