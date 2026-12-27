# Credits

The textures, skies, models and music were all made by other people and downloaded. They are CC0 (public domain), except the three.js files, which are MIT.

The game resizes, compresses, recolours and tone-maps them. Some files are derived from them:

- **Plants and trees** (`assets/veg/`) are pictures rendered from Poly Haven's scanned 3D plants, because the full scans are too heavy for a Chromebook.
- **Animated creatures** (`assets/models/actors.bin`) are key poses taken from Quaternius' animated models. The people's walk and idle movements were added for this game, because those models come without animation.
- **Menu thumbnails** (`assets/thumbs/`) are screenshots of the game.

## Poly Haven (CC0), polyhaven.com

- **Ground, rock, plaster and metal textures:** each file in `assets/tex/` has the same name as its Poly Haven page, `https://polyhaven.com/a/NAME`, except `ice` and `water_normal` (below). City paving is large_grey_tiles, concrete_floor_worn_02 and concrete_wall_006.
- **Skies:** the "pure sky" HDRIs, named the same way in `assets/sky/`, except `moon.jpg`.
- **Rocks, cliffs and dead wood:** `assets/models/ph_*`, simplified from the scans.
- **Plants and trees:** fir_tree_01, fir_sapling_medium, island_tree_01/02, jacaranda_tree, tree_small_02, quiver_tree_01/02, searsia_lucida, fern_02, shrub_03, grass_medium_01/02, cheiridopsis_succulent, dry_branches_medium_01.

- **Night skies:** rogland_clear_night and dikhololo_night (full HDRIs; only the sky half is kept, `tools/asset-prep/skies2.py`).
- **More ground:** coast_sand_01, grass_ground, gravelly_sand, sandy_gravel, brown_mud_leaves_01, forest_leaves_04, wood_chip_path, brown_mud, rock_ground, concrete_floor_02, worn_asphalt, concrete_layers, clean_asphalt, low_tide_rocks (`tools/asset-prep/tex2.py`).
- **Bridge decks** use the concrete photo above.

Downloaded from the `zuujis-cc0/polyhaven-*` mirrors on GitHub.

## ambientCG (CC0), ambientcg.com

- `tex/ice.webp` is Ice002.
- **Building fronts and their lit windows** (`assets/city/`): glass is Facade001/002, tower 021B, brick 022B, open 023B, dark 024B, block 025B, warm 018A/B, stone 019A/B. The tower shapes themselves are built by the game and wrapped in these photos.

## Quaternius (CC0), quaternius.com

- *Ultimate Spaceships*: the speeders, traffic, ships overhead, squadrons, landing freighters and the capital ships (`ship_*`, scaled up).
- *Ultimate Space Kit*: domes and houses (`qs_*`).
- *Cyberpunk Game Kit* and *Modular Sci-Fi pack*: street lamps, rooftop gear, crates, statues, drones and small robots (`prop_*`, actors).
- *Ultimate Modular Men* and *Women*: townsfolk. *Animated Mech Pack*: big robots.
- *Ultimate Animated Animals*, *Animated Dinosaur Pack* and *Animal Pack Vol. 2* (eagle): wildlife.

Downloaded via `trebeljahr/quaternius-showcase`.

## Kenney (CC0), kenney.nl

- *City Kit Commercial*: parasols and awnings. *Board Game Icons*: the symbols on neon signs. Smoke Particle Assets: the smoke puff.
- *Space Kit*: hangars, gates (including the ring gates over the lane), dishes and machinery, the six open speeder bikes (`kenney_craft-*`), crystals, craters, the meteor, rocket parts and scaffold towers (`kenney_*`). Downloaded via `Hidencod/tge-assets`.
- *Watercraft Kit*: the sailing and fishing boats on Thalassa (`kenney_boat-*`).

## Nature and ambience recordings, OpenGameArt (CC0)

Trimmed, filtered, levelled and cross-faded into loops (`tools/asset-prep/sounds.py`). Files are in `assets/amb/`; page addresses are `https://opengameart.org/content/NAME`.

| File | Title | Author | Page |
|---|---|---|---|
| rain_soft | AMB Rain Loop 1 | Kresiek The Furry | amb-rain-loop-1 |
| rain_hard | AMB Rain Loop 2 | Kresiek The Furry | amb-rain-loop-2 |
| rain_roof | Rain in the Gutter Loop | Ogrebane | rain-gutter-loop |
| thunder | Rain + Long Thunder | WuxiaScrub | rain-long-thunder |
| birds_a, bird_1 to 4 | Forest bird sounds | pauliuw | forest-bird-sounds |
| birds_b | AMB Morning Sounds | Kresiek The Furry | amb-morning-sounds-perfect-loop |
| bird_5 to 7 | Ambient Bird Sounds | isaiah658 | ambient-bird-sounds |
| crickets_a | cricket sounds | syncopika | cricket-sounds |
| crickets_b | Sound Effects Pack (night crickets) | OwlishMedia | sound-effects-pack |
| wind_low | Storm Arwen 2022 | Tsorthan Grove | storm-arwen-2022 |
| wind_high | wind1 | Luke.RUSTLTD | wind1 |
| water | Sea and river wave sounds | RandomMind | sea-and-river-wave-sounds |
| rumble | underwater or space engine rumble | gmason | underwater-or-space-engine-rumble |
| embers | Fireplace Sound loop | PagDev | fireplace-sound-loop |
| town | Misc SFX Pack (street ambience) | Timopy | misc-sfx-pack |
| chime | Pleasing Bell Sound Effect | Spring Spring | pleasing-bell-sound-effect |

## KayKit (CC0), kaylousberg.com

- *Space Base Bits*: wind turbines (`prop_mast`, `prop_blades`).

## Music, OpenGameArt (CC0)

- **Lo-fi** by HoliznaCC0, from the collections `lo-fi-and-chill-collection`, `sad-lo-fi-lofi-collectioni` and `happy-lo-fi-lofi-collection`: First Snow, Morning Coffee, Snow Drift, Glad To Be Stuck Inside, 2 Hour Delay, Everything You Ever Dreamed, Something In the Air, A Little Shade, Fire Place, Winter Blues, Yesterday, Letting Go Of The Past, Clouds.
- **"Chill lofi inspired"** by omfgdude, loop edit by qubodup.
- **Space:** "Space Music: Out There" by yd, "Calm Track" by pmiller, "Caught in the Desert Plains" by Tozan.
- **Galactic** (orchestral), files `assets/music/orch_*`, pages at `https://opengameart.org/content/NAME`:

| File | Title | Author | Page |
|---|---|---|---|
| orch_legend | A Legend Will Rise (Orchestral) | CodeManu | a-legend-will-rise-orchestral |
| orch_bright_stars | Bright Stars | Gena Sealov | bright-stars |
| orch_negev_desert | Desert calmness and fighting (orchestral), the "Negev Desert Loop" part, looped four times | Dizzy Crow | desert-calmness-and-fighting-orchestral-141 |
| orch_heroic_stance | Heroic Stance | Louswan | heroic-stance |
| orch_long_strings | Longstringorchestra 1 | Tozan | longstringorchestra-1 |
| orch_alone_stars | Alone with the Stars | Tsorthan Grove | alone-with-the-stars |

All sounds and music were downloaded from the `zuujis-cc0/opengameart-*` mirrors on GitHub, and every track was brought to the same loudness (-21 LUFS).

## three.js (MIT)

- The library is bundled into `game.js`.
- From its examples: `water_normal`, the small particle sprites, the noise image, `moon.jpg` (`moon_1024.jpg`, a NASA-based moon map) and the sun flare photos (`fx/flare_glow.png`, `fx/flare_ring.png`, from `lensflare0.png` and `lensflare3.png`).

## Speeder sounds, OpenGameArt (CC0)

Trimmed, cross-faded into loops and levelled (`tools/asset-prep/engine-sounds.py`). Files are in `assets/amb/`; pages at `https://opengameart.org/content/NAME`, downloaded from the `zuujis-cc0/opengameart-sound-effect-*` mirrors.

| File | Title | Author | Page |
|---|---|---|---|
| engine_hum | Hovermobile SFX | Umplix | hovermobile-sfx |
| engine_boost | Rocket Engine | theMinesAreShakin | rocket-engine |
| boost_start | Warp Engine Engage Sound | bart | warp-engine-engage-sound |
| flyby_small, flyby_big | SpaceShipSounds | Nia Mi | spaceshipsounds |
| whoosh | Air whoosh | pyranostudios | air-whoosh |

The rushing air is the `wind_high` recording above, sped up with the speeder.

## Made in the game

The optional brown and pink noise (a study aid) is made live with the Web Audio API. Raindrops on the window are a shader effect, not a texture. The second sun on Tashari and the ships' engine and running lights are glows drawn by a shader.
