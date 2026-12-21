#!/usr/bin/env bash
# Downloads the CC0 source assets (from GitHub mirrors) into ./_src.
# Only needed if you want to re-run tools/process-*.  The processed files are already in assets/.
set -e
mkdir -p _src && cd _src
get() { # repo, files...
  local repo=$1; shift; local dir=$(echo $repo | tr / _)
  [ -d "$dir" ] || git clone -q --depth 1 --filter=blob:none --no-checkout "https://github.com/$repo" "$dir"
  git -C "$dir" sparse-checkout set --no-cone "$@" && git -C "$dir" checkout -q
}
# Poly Haven ground/stone textures (CC0) mirrored by zuujis-cc0
PH='1k/*_diff_1k.jpg'
get zuujis-cc0/polyhaven-textures-ground-and-terrain "aerial_sand/$PH" "dense_sand/$PH" "cracked_red_ground/$PH" "burned_ground_01/$PH"
get zuujis-cc0/polyhaven-textures-ground-and-terrain-2 "dry_ground_01/$PH"
get zuujis-cc0/polyhaven-textures-ground-and-terrain-3 "mud_cracked_dry_03/$PH" "leafy_grass/$PH"
get zuujis-cc0/polyhaven-textures-ground-and-terrain-4 "rocky_trail_02/$PH" "rocky_terrain_02/$PH" "mud_forest/$PH" "red_sand/$PH"
get zuujis-cc0/polyhaven-textures-ground-and-terrain-5 "snow_01/$PH" "snow_02/$PH" "stony_dirt_path/$PH" "terrain_red_01/$PH" "sparse_grass/$PH"
get zuujis-cc0/polyhaven-textures-stone "cliff_side/$PH" "dark_rock/$PH" "dark_rock_02/$PH" "aerial_rocks_02/$PH"
get zuujis-cc0/polyhaven-textures-stone-3 "rock_boulder_dry/$PH"
get zuujis-cc0/polyhaven-textures-stone-4 "seaside_rock/$PH"
# HDR skies (Poly Haven, CC0) via three.js examples and pmndrs/drei-assets
get mrdoob/three.js examples/textures/equirectangular/quarry_01_1k.hdr examples/textures/equirectangular/blouberg_sunrise_2_1k.hdr \
  examples/textures/equirectangular/moonless_golf_1k.hdr examples/textures/equirectangular/spruit_sunrise_1k.hdr \
  examples/textures/noises/perlin/rgb-256x256.png examples/textures/sprites/spark1.png examples/textures/sprites/circle.png \
  examples/textures/sprites/snowflake1.png examples/textures/waternormals.jpg examples/textures/ambientcg/Ice002_1K-JPG_Color.jpg
get pmndrs/drei-assets hdri/kiara_1_dawn_1k.hdr hdri/dikhololo_night_1k.hdr hdri/venice_sunset_1k.hdr hdri/immenstadter_horn_1k.hdr hdri/rooitou_park_1k.hdr
# Models: Kenney Space Kit (CC0) and Quaternius packs (CC0)
get Hidencod/tge-assets 'packs/space-kit/*.glb'
get trebeljahr/quaternius-showcase LICENSES.md 'public/glb/ultimate_space_pack/*' 'public/glb/nature_pack/*' 'public/glb/spaceships_pack/*'
# Music (CC0) from OpenGameArt mirrors
get zuujis-cc0/opengameart-music-63 calm-track/calm_track-loop.ogg
get zuujis-cc0/opengameart-music-81 space-music-out-there/OutThere_0.ogg 'atmospheric-puzzles/krank_music/krank_music/menu/*.ogg'
get zuujis-cc0/opengameart-music-73 caught-in-the-desert-plains/telosdesert_0.ogg
