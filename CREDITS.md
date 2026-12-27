# Credits

The textures, skies, models, sounds and music were all made by other people and downloaded. Nearly all of them are CC0 (public domain). Two exceptions: the `wind_low` recording is CC-BY 4.0 (credited below as its author asks), and the three.js files are MIT.

The game resizes, compresses, recolours and tone-maps them. Some files are derived from them:

- **Plants and trees** (`assets/veg/`) are pictures rendered from Poly Haven's scanned 3D plants, because the full scans are too heavy for a Chromebook.
- **Animated creatures** (`assets/models/actors.bin`) are key poses taken from Quaternius' animated models. The people's walk and idle movements were added for this game, because those models come without animation.
- **Menu thumbnails** (`assets/thumbs/`) are screenshots of the game.

## Where the files came from, and the licence check

Most files were downloaded from GitHub copies of the original sites (named under each source below), because the original sites can't be downloaded from the build machine. A copy only mirrors the original. The original page is the one that counts, so each source below links to it.

On 27 December 2026 each licence was checked on the original site:

- **Confirmed CC0 on the original site:** Poly Haven ([licence page](https://polyhaven.com/license)), ambientCG ([licence page](https://docs.ambientcg.com/license)), Kenney ([support page](https://kenney.nl/support) and each pack page), KayKit Space Base Bits ([pack page](https://kaylousberg.itch.io/space-base-bits)), each Quaternius pack page listed below, and the OpenGameArt pages marked ✓ in the tables.
- **Not CC0 on the original site:** *Storm Arwen 2022* (`wind_low`) now shows CC-BY 4.0. The GitHub copy listed it as CC0, but this game follows the original page, so it is credited under CC-BY 4.0 below.
- **Couldn't be read:** for the OpenGameArt pages marked "mirror" in the tables, the original page either refused automated reading or came back without its licence field. Those rows rely on the GitHub copy, which only takes entries whose OpenGameArt licence list includes CC0 (the copy was last updated 14 December 2026). Opening the page link in a browser shows the licence.

## Poly Haven (CC0), [polyhaven.com](https://polyhaven.com)

[Licence: every asset is CC0](https://polyhaven.com/license). Each asset's page is `https://polyhaven.com/a/NAME`.

- **Ground, rock, plaster and metal textures:** each file in `assets/tex/` has the same name as its Poly Haven page, except `ice` and `water_normal` (below). City paving is large_grey_tiles, concrete_floor_worn_02 and concrete_wall_006.
- **Skies:** the "pure sky" HDRIs, named the same way in `assets/sky/`, except `moon.jpg`.
- **Night skies:** [rogland_clear_night](https://polyhaven.com/a/rogland_clear_night) and [dikhololo_night](https://polyhaven.com/a/dikhololo_night) (full HDRIs; only the sky half is kept, `tools/asset-prep/skies2.py`).
- **Rocks, cliffs and dead wood:** `assets/models/ph_*`, simplified from the scans.
- **Plants and trees:** fir_tree_01, fir_sapling_medium, island_tree_01/02, jacaranda_tree, tree_small_02, quiver_tree_01/02, searsia_lucida, fern_02, shrub_03, grass_medium_01/02, cheiridopsis_succulent, dry_branches_medium_01.
- **More ground:** coast_sand_01, grass_ground, gravelly_sand, sandy_gravel, brown_mud_leaves_01, forest_leaves_04, wood_chip_path, brown_mud, rock_ground, concrete_floor_02, worn_asphalt, concrete_layers, clean_asphalt, low_tide_rocks (`tools/asset-prep/tex2.py`).
- **Bridge decks** use the concrete photo above.

Downloaded from the `zuujis-cc0/polyhaven-*` copies on GitHub.

## ambientCG (CC0), [ambientcg.com](https://ambientcg.com)

[Licence: every asset is CC0 1.0](https://docs.ambientcg.com/license). Each material's page is `https://ambientcg.com/view?id=NAME`.

- `tex/ice.webp` is Ice002.
- **Building fronts and their lit windows** (`assets/city/`): glass is Facade001/002, tower 021B, brick 022B, open 023B, dark 024B, block 025B, warm 018A/B, stone 019A/B. The tower shapes themselves are built by the game and wrapped in these photos.

Downloaded from the `zuujis-cc0/ambientcg-*` copies on GitHub.

## Quaternius (CC0), [quaternius.com](https://quaternius.com)

Each pack page below lists its licence as CC0.

- [Ultimate Spaceships](https://quaternius.com/packs/ultimatespaceships.html): the speeders, traffic, ships overhead, squadrons, landing freighters and the capital ships (`ship_*`, scaled up).
- [Ultimate Space Kit](https://quaternius.com/packs/ultimatespacekit.html): domes and houses (`qs_*`).
- [Cyberpunk Game Kit](https://quaternius.com/packs/cyberpunkgamekit.html) and [Ultimate Modular Sci-Fi](https://quaternius.com/packs/ultimatemodularscifi.html): street lamps, rooftop gear, crates, statues, drones and small robots (`prop_*`, actors).
- [Ultimate Modular Men](https://quaternius.com/packs/ultimatemodularcharacters.html) and [Ultimate Modular Women](https://quaternius.com/packs/ultimatemodularwomen.html): townsfolk. [Animated Mech Pack](https://quaternius.com/packs/animatedmech.html): big robots.
- [Ultimate Animated Animals](https://quaternius.com/packs/ultimateanimatedanimals.html) and [Animated Dinosaur Pack](https://quaternius.com/packs/animateddinosaurs.html): wildlife.
- *Animal Pack Vol. 2* (the eagle), from Quaternius' OpenGameArt entry [Animated Animales Low Poly](https://opengameart.org/content/animated-animales-low-poly) (mirror: the page couldn't be read).

Downloaded via `trebeljahr/quaternius-showcase` (and `zuujis-cc0/opengameart-quaternius-3d-art` for the eagle).

## Kenney (CC0), [kenney.nl](https://kenney.nl)

[Licence: all game assets are CC0](https://kenney.nl/support), and each pack page says CC0.

- [City Kit (Commercial)](https://kenney.nl/assets/city-kit-commercial): parasols and awnings. [Board Game Icons](https://kenney.nl/assets/board-game-icons): the symbols on neon signs. [Smoke Particles](https://kenney.nl/assets/smoke-particles): the smoke puff.
- [Space Kit](https://kenney.nl/assets/space-kit): hangars, gates (including the ring gates over the lane), dishes and machinery, the six open speeder bikes (`kenney_craft-*`), crystals, craters, the meteor, rocket parts and scaffold towers (`kenney_*`).
- [Watercraft Kit](https://kenney.nl/assets/watercraft-kit): the sailing and fishing boats on Thalassa (`kenney_boat-*`).

Downloaded via `Hidencod/tge-assets`.

## KayKit (CC0), [kaylousberg.com](https://kaylousberg.com)

- [Space Base Bits](https://kaylousberg.itch.io/space-base-bits) ("CC0 Licensed" on its page): wind turbines (`prop_mast`, `prop_blades`).

## Nature and ambience recordings, OpenGameArt

Trimmed, filtered, levelled and cross-faded into loops (`tools/asset-prep/sounds.py`). Files are in `assets/amb/`. Downloaded from the `zuujis-cc0/opengameart-sound-effect-*` copies on GitHub. In the licence column, ✓ means checked on the original page.

| File | Title | Author | Original page | Licence |
|---|---|---|---|---|
| rain_soft | AMB Rain Loop 1 | Kresiek The Furry | [amb-rain-loop-1](https://opengameart.org/content/amb-rain-loop-1) | CC0 ✓ |
| rain_hard | AMB Rain Loop 2 | Kresiek The Furry | [amb-rain-loop-2](https://opengameart.org/content/amb-rain-loop-2) | CC0 ✓ |
| rain_roof | Rain in the Gutter Loop | Ogrebane | [rain-gutter-loop](https://opengameart.org/content/rain-gutter-loop) | CC0 ✓ |
| thunder | Rain + Long Thunder | WuxiaScrub | [rain-long-thunder](https://opengameart.org/content/rain-long-thunder) | CC0 ✓ |
| birds_a, bird_1 to 4 | Forest bird sounds | pauliuw | [forest-bird-sounds](https://opengameart.org/content/forest-bird-sounds) | CC0 ✓ |
| birds_b | AMB Morning Sounds (Perfect Loop) | Kresiek The Furry | [amb-morning-sounds-perfect-loop](https://opengameart.org/content/amb-morning-sounds-perfect-loop) | CC0 ✓ |
| bird_5 to 7 | Ambient Bird Sounds | isaiah658 | [ambient-bird-sounds](https://opengameart.org/content/ambient-bird-sounds) | CC0 ✓ |
| crickets_a | cricket sounds | syncopika | [cricket-sounds](https://opengameart.org/content/cricket-sounds) | CC0 ✓ |
| crickets_b | Sound Effects Pack (night crickets) | OwlishMedia | [sound-effects-pack](https://opengameart.org/content/sound-effects-pack) | CC0 (mirror) |
| wind_low | Storm Arwen 2022 | Tsorthan Grove | [storm-arwen-2022](https://opengameart.org/content/storm-arwen-2022) | **CC-BY 4.0** ✓, see below |
| wind_high | wind1 | Luke.RUSTLTD | [wind1](https://opengameart.org/content/wind1) | CC0 ✓ |
| water | Sea and river wave sounds | RandomMind | [sea-and-river-wave-sounds](https://opengameart.org/content/sea-and-river-wave-sounds) | CC0 ✓ |
| rumble | underwater or space engine rumble | gmason | [underwater-or-space-engine-rumble](https://opengameart.org/content/underwater-or-space-engine-rumble) | CC0 ✓ |
| embers | Fireplace Sound loop | PagDev | [fireplace-sound-loop](https://opengameart.org/content/fireplace-sound-loop) | CC0 (mirror) |
| town | Misc SFX Pack (street ambience) | Timopy | [misc-sfx-pack](https://opengameart.org/content/misc-sfx-pack) | CC0 (mirror) |
| chime | Pleasing Bell Sound Effect | Spring Spring | [pleasing-bell-sound-effect](https://opengameart.org/content/pleasing-bell-sound-effect) | CC0 (mirror) |

**Attribution for `wind_low`:** "Storm Arwen 2022" by Tsorthan Grove, licensed under [CC-BY 4.0](https://creativecommons.org/licenses/by/4.0/), from https://opengameart.org/content/storm-arwen-2022. Changed for this game: a 59-second section was cut out, band-filtered, smoothed, levelled and cross-faded into a loop (`assets/amb/wind_low.ogg`). In the game it is mixed with the other sounds at changing volume.

## Speeder sounds, OpenGameArt

Trimmed, cross-faded into loops and levelled (`tools/asset-prep/engine-sounds.py`). Files are in `assets/amb/`, downloaded from the `zuujis-cc0/opengameart-sound-effect-*` copies.

| File | Title | Author | Original page | Licence |
|---|---|---|---|---|
| engine_hum | Hovermobile SFX | Umplix | [hovermobile-sfx](https://opengameart.org/content/hovermobile-sfx) | CC0 ✓ |
| engine_boost | Rocket Engine | theMinesAreShakin | [rocket-engine](https://opengameart.org/content/rocket-engine) | CC0 (mirror) |
| boost_start | Warp Engine Engage Sound | bart | [warp-engine-engage-sound](https://opengameart.org/content/warp-engine-engage-sound) | CC0 ✓ |
| flyby_small, flyby_big | SpaceShipSounds | Nia Mi | [spaceshipsounds](https://opengameart.org/content/spaceshipsounds) | CC0 ✓ |
| whoosh | Air whoosh | pyranostudios | [air-whoosh](https://opengameart.org/content/air-whoosh) | CC0 (mirror) |

The rushing air is the `wind_high` recording above, sped up with the speeder.

## Music, OpenGameArt

Every track was brought to the same loudness (-21 LUFS). Downloaded from the `zuujis-cc0/opengameart-music-*` copies on GitHub.

| Files | Title | Author | Original page | Licence |
|---|---|---|---|---|
| lofi_first_snow, lofi_morning_coffee, lofi_snow_drift, lofi_stuck_inside, lofi_two_hour_delay, lofi_everything, lofi_something_air, lofi_a_little_shade | Lo-Fi and Chill (Collection) | HoliznaCC0 | [lo-fi-and-chill-collection](https://opengameart.org/content/lo-fi-and-chill-collection) | CC0 (mirror) |
| lofi_fire_place, lofi_winter_blues, lofi_yesterday | Sad Lo-Fi (Lofi Collectioni) | HoliznaCC0 | [sad-lo-fi-lofi-collectioni](https://opengameart.org/content/sad-lo-fi-lofi-collectioni) | CC0 ✓ (the page says "public domain Cc0") |
| lofi_letting_go, lofi_clouds | Happy Lo-Fi (Lofi Collection) | HoliznaCC0 | [happy-lo-fi-lofi-collection](https://opengameart.org/content/happy-lo-fi-lofi-collection) | CC0 ✓ |
| lofi_chill_inspired | Chill lofi inspired [loop edit] | omfgdude, loop edit by qubodup | [chill-lofi-inspired-loop-edit](https://opengameart.org/content/chill-lofi-inspired-loop-edit) | CC0 (mirror) |
| out_there | Space Music: Out There | yd | [space-music-out-there](https://opengameart.org/content/space-music-out-there) | CC0 ✓ |
| calm_track | Calm Track | pmiller | [calm-track](https://opengameart.org/content/calm-track) | CC0 ✓ |
| desert_plains | Caught in the Desert Plains | Tozan | [caught-in-the-desert-plains](https://opengameart.org/content/caught-in-the-desert-plains) | CC0 ✓ |
| orch_legend | A Legend Will Rise (Orchestral) | CodeManu | [a-legend-will-rise-orchestral](https://opengameart.org/content/a-legend-will-rise-orchestral) | CC0 (mirror) |
| orch_bright_stars | Bright Stars | Gena Sealov | [bright-stars](https://opengameart.org/content/bright-stars) | CC0 (mirror) |
| orch_negev_desert | Desert calmness and fighting (orchestral) [1:41], the "Negev Desert Loop" part, looped four times | Dizzy Crow | [desert-calmness-and-fighting-orchestral-141](https://opengameart.org/content/desert-calmness-and-fighting-orchestral-141) | CC0 (mirror) |
| orch_heroic_stance | Heroic Stance | Louswan | [heroic-stance](https://opengameart.org/content/heroic-stance) | CC0 ✓ |
| orch_long_strings | Longstringorchestra 1 | Tozan | [longstringorchestra-1](https://opengameart.org/content/longstringorchestra-1) | CC0 ✓ |
| orch_alone_stars | Alone with the Stars | Tsorthan Grove | [alone-with-the-stars](https://opengameart.org/content/alone-with-the-stars) | CC0 (mirror) |

Lo-fi track names: First Snow, Morning Coffee, Snow Drift, Glad To Be Stuck Inside, 2 Hour Delay, Everything You Ever Dreamed, Something In the Air, A Little Shade, Fire Place, Winter Blues, Yesterday, Letting Go Of The Past, Clouds. The orchestral tracks make up the "Galactic" station.

## three.js (MIT), [github.com/mrdoob/three.js](https://github.com/mrdoob/three.js)

- The library is bundled into `game.js` ([MIT licence](https://github.com/mrdoob/three.js/blob/dev/LICENSE)).
- From its examples: `water_normal`, the small particle sprites, the noise image, `moon.jpg` (`moon_1024.jpg`, a NASA-based moon map) and the sun flare photos (`fx/flare_glow.png`, `fx/flare_ring.png`, from `lensflare0.png` and `lensflare3.png`).

## Made in the game

The optional brown and pink noise (a study aid) is made live with the Web Audio API. Raindrops on the window are a shader effect, not a texture. The second sun on Tashari and the ships' engine and running lights are glows drawn by a shader.
