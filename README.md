# Speeder Roads

A cozy, endless hover-speeder ride across eight planets. It runs in the browser and is built with Chromebooks in mind. There are no goals or timers: just the lane, the music and the horizon.

The code was written by Claude (Anthropic's AI); ravi1234567890a directed the project and publishes it.

It's an original game with a space-western mood, and the pacing takes after [Slow Roads](https://slowroads.io). The planets, towns and speeders are its own, and it contains no Star Wars or Lucasfilm assets.

## Study mode

Press **STUDY** in the menu (or `B` while riding). The speeder drives itself at a gentle pace, the controls fade away, and nothing pops up, flashes or cuts. Move the mouse to bring back the dock:

- **Sounds:** lo-fi, space music or nature only, with separate sliders for music, rain, wind, nature, towns, the speeder, and optional brown or pink noise.
- **Scene:** four views (Drift, Chase, Window, Cockpit), rain, sky, slow day and night, study speed, dimmer, 30 fps battery saver.
- **Timer:** 25/5, 50/10, 90/15 or an open-ended Flow count, with a soft chime. The time also shows in the tab title.
- **To do:** up to six items.
- **Pop out:** a small always-on-top window (Chrome).

Sound and the timer keep going when you switch tabs. The ride waits where you left it, unless it's popped out. You can still steer; it takes over again when you let go. Settings and tasks are saved in your browser only.

## Play

- **Online:** turn on GitHub Pages (Settings → Pages → Deploy from a branch → `main` / root), then open `https://ravi1234567890a.github.io/simple-drive-/`.
- **Offline:** Code → Download ZIP, unzip everything, then open `index.html` in Chrome.

If it feels slow, set Graphics to **Low** in the menu. **Auto** adjusts by itself.

**Ultra** has the thickest scenery and longest view, for machines that hold 60 fps on High. Medium and up add drifting mist, cloud shadows, sun shafts, soft glow and bumpier ground. Low leaves those out to stay fast.

## Controls

| Action | Keyboard | Gamepad | Touch |
|---|---|---|---|
| Accelerate / brake | W / S or ↑ / ↓ | RT / LT | throttle bar |
| Steer | A / D or ← / → | Left stick | steering slider |
| Boost / hop | Shift / Space | A / B | push the bar past the top |
| Cruise control | T | X | Cruise |
| Change camera | C | Y | View |
| Look around | drag the mouse | right stick | drag the view |
| Sky: dawn / day / sunset / night | Q / E (N = night) | | |
| Next song | M | | |
| Study mode / change the rain | B / O | | Menu |
| Hyperspace to the next planet | J | | Menu |
| Back onto the lane / switch cruise lane | R / L | | Menu |
| Photo mode / hide HUD / fullscreen | P (Enter saves) / H / F | | Menu |
| Power slide | brake + steer at speed | LT + stick | brake + steer |
| Menu (sky, traffic, weather, music) | Esc | Start | Menu |

### Touch

- **Throttle bar** (left): slide to a speed and let go; it holds that speed. The bottom brakes, past the top boosts.
- **Steering slider** (right): slide to steer, let go to straighten. You can also drag anywhere in the lower half of the screen, not just on the controls.
- **Cruise** drives for you, and the bar then sets the cruise speed. Steer or brake to take over.
- **Lane help** gently follows the lane while your steering thumb rests. Turn it off, change steering strength or swap sides in the Menu.

## Planets

- **Tashari:** honey-coloured canyon desert under twin suns and two pale moons, dotted with lonely homesteads and moisture-farm masts.
- **Verdaan:** a forest moon with tall firs, ferny verges and lakes.
- **Kryos:** snowfields, frozen lakes and dark firs.
- **Ashfall:** basalt plains with slow rivers of lava.
- **Coralline:** rose-coloured flats and wind-carved stone.
- **Thalassa:** islands and turquoise sea, long sea bridges, sea stacks and sailing boats.
- **Mirefen:** a misty swamp moon with pools under boardwalk bridges and fireflies after dark.
- **Aurelia Prime:** a planet-wide city, one tower district after another.
- **Galaxy Tour:** jumps to a new planet every 15 km.

Nights are real starry skies with the Milky Way. Looking toward the sun gives a soft lens flare (switch it off in the pause menu).

## The lane

- **Guide studs** line both edges; after dusk a slow wave of light runs ahead along them.
- **Ring gates** stand over the lane every kilometre or so on straight stretches.
- **Bridges** on pillars carry the lane over gullies, lakes and the sea.

## Speeders

Pick one in the garage: five skiffs and six open speeder bikes, each with its own speed, boost and grip. Boost runs on a charge (the amber ring on the speedometer) that refills while you cruise. Brake while turning hard at speed to slide the tail out.

## Landmarks

Every few kilometres something big stands beside the lane: a crashed starship half sunk in the ground, a field of glowing crystals, a meteor crater, an old rocket on its launch pad or a giant statue.

## Photo mode and journey log

- **Photo mode** (P, or Photo mode in the pause menu) holds the ride still. Drag to orbit, scroll to zoom, pick a filter, and press Save photo or Enter.
- **Journey** (menu or pause) shows how far you've ridden, time in the saddle, towns passed, landmarks, top speed and distance on each planet. It's kept in this browser only.
- The pause menu also has field of view, km/h or mph, and the sun flare switch.

## Cities and wildlife

- **Cities** come up every few kilometres: towers with lit windows, neon signs, markets, crowds, robots and lanes of flying traffic. Lamps and windows come on at dusk. Small towns sit in between.
- **Wildlife** differs by planet: deer, wolves, horses, dinosaur-like grazers, giant sauropods on the horizon, and flocks of birds. Shy animals run if you get close.
- **Grass** ripples in the wind around you on Medium graphics and up.

## Ships

- **Capital ships:** every few minutes a starship hundreds of metres long drifts across the sky beside the lane, with fighters circling it. It keeps pace a little slower than you, so it slides past over a couple of minutes. Its engines and running lights glow at night.
- **Squadrons:** now and then a V of fighters sweeps low over the lane toward you. They stay away in study mode.
- **Spaceports:** freighters come down beside towns with a spaceport, rest with their engines idling, then climb away.
- Setting **Traffic** to 0 in the menu turns all of these off.

## Music

Pick a station in the pause menu (Esc) or in study mode's Sounds panel: **Galactic** (sweeping orchestral space music, the default for new players), **Lo-fi**, **Space** or nature only.

## Build from source

```bash
npm install
npm run build   # bundles src/ into game.js, and packs assets into assets-pack.js and sound-pack.js
```

`tools/asset-prep/` holds the scripts that prepared the downloaded assets. They're kept for reference: their folder paths need editing before they'll run elsewhere. You don't need them to build the game.

Sources and licences for every asset are in [CREDITS.md](CREDITS.md).

## Licence

The game's own code (everything in `src/`, `tools/`, `index.html` and the built `game.js`) is under the [MIT licence](LICENSE). The textures, skies, models, sounds and music are other people's work under their own licences (CC0, except three.js, which is MIT), listed in [CREDITS.md](CREDITS.md); the MIT licence doesn't cover them.
