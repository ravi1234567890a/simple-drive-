# Credits

## Textures (in `assets/textures/`, resized to 512 px WebP)

| File | Source | License |
|---|---|---|
| `ground_leaves.webp` | ambientCG — Ground041 | CC0 |
| `ground_dirt.webp` | ambientCG — Ground042 | CC0 |
| `moss.webp` | ambientCG — Moss002 | CC0 |
| `rock.webp` | ambientCG — Rock035 | CC0 |
| `metal_plates.webp` | ambientCG — MetalPlates006 | CC0 |
| `ice.webp`, `ice_cracked.webp` | ambientCG — Ice002, Ice003 (via the three.js examples) | CC0 |
| `water_normal.webp` | three.js examples (`waternormals.jpg`) | MIT |

ambientCG: https://ambientcg.com (public-domain CC0 materials).

All other textures (sand, snow, salt crust, bark, ferns, noise, glow) are generated in code at startup.

## Code

- [three.js](https://threejs.org) r187 — MIT License, bundled into `game.js`.
- Technique references: *How Slow Roads intrigues gamers and developers alike* (web.dev case study).

## Audio

All sound is synthesized live with the Web Audio API. No audio files are used.
