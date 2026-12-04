# DALSORI Modular Hanok GLB Kit v1

## Status and authority

This is the authoritative production specification for the first DALSORI modular hanok GLB set. The visual direction comes from `docs/concept/hanok_core_modules_v1.png`, `hanok_window_door_v1.png`, and `hanok_roof_modules_v1.png`; their embedded measurements do not override this document.

This kit is visual environment content only. Player bounds, interaction points, transitions, spawn points, audio, and character billboards remain separate gameplay systems.

## Global conventions

- **World scale:** 1 Blender Unit = 1 meter.
- **PRIMARY STRUCTURAL BAY:** 2.00m.
- **MASTER SNAP GRID:** 0.50m. All connection points snap to this grid.
- **Bay compatibility:** one 2.00m wall, one 2.00m beam, and one 2m × 2m floor module each occupy one primary bay; one 4.00m roof-straight module spans two primary bays.
- **Runtime orientation:** after `GLTFLoader` / React Three Fiber loading, +Y is up, +X is module width/right, +Z is the visual front/outward direction. No runtime corrective rotation is expected.
- **Blender authoring orientation:** model with +Z up and the front facing Blender -Y; Blender's glTF exporter produces the runtime orientation above.
- **Origins:** use the asset-specific pivot below. Keep the local ground/reference plane at origin Y = 0 wherever applicable.
- **Transforms:** apply location-to-origin, rotation, and scale before export. The exported root must have scale `(1, 1, 1)`, no arbitrary parent offset, and no corrective runtime transforms.
- **Character references:** Doha is approximately 1.84m; Dallae is approximately 0.92m; the raised deck is 0.45m; a standard door opening is 2.1m high.
- **Collision:** visual GLBs do not become collision sources. Retain simple, separately-authored colliders in gameplay/world code.

## Shared material vocabulary

Use only the slots required by a module, with the names spelled exactly as follows.

| Material slot | Use |
|---|---|
| `DALSORI_Timber_Dark` | structural frames, columns, beams |
| `DALSORI_Timber_Warm` | deck boards and warm interior wood |
| `DALSORI_Plaster` | muted warm plaster wall infill |
| `DALSORI_Hanji` | paper panels; prepared for later semi-opacity/transmission |
| `DALSORI_RoofTile` | charcoal-indigo tiled roof surface |
| `DALSORI_Stone` | foundations and steps |
| `DALSORI_BlackMetal` | door fittings only |

Use packed PBR textures at 512–1024px by default. A 2048px map is allowed only for a close-view hero module and must be justified in its asset review. Keep UVs within 0–1 unless an intentionally documented tiling material is used.

## Asset specifications

### `hanok_column_A.glb`

- **Runtime destination:** `public/models/hanok/architecture/hanok_column_A.glb`
- **Purpose:** primary dark-timber structural post with a modest stone footing.
- **Dimensions:** 0.30m W × 0.30m D × 3.00m H (including 0.15m stone footing).
- **Origin/pivot:** floor-center at the column footprint; vertical Y axis begins at ground level.
- **Snap behavior:** origin snaps to 0.5m grid intersections; beam seats at Y = 3.00m.
- **Materials:** `DALSORI_Timber_Dark`, `DALSORI_Stone`.
- **Triangle budget:** ≤ 650 triangles.
- **UV guidance:** 512px timber/stone textures; preserve visible grain direction.

### `hanok_beam_A.glb`

- **Runtime destination:** `public/models/hanok/architecture/hanok_beam_A.glb`
- **Purpose:** horizontal timber that spans one standard 2.00m structural bay.
- **Dimensions:** 2.00m L × 0.30m H × 0.25m D.
- **Origin/pivot:** left-end center, at the beam's vertical/depth center.
- **Snap behavior:** local +X runs along its 2.00m length; the right endpoint lands exactly 2.00m from origin; stack/align to column beam seat at Y = 3.00m. Both endpoints remain compatible with the 0.50m master snap grid.
- **Materials:** `DALSORI_Timber_Dark`.
- **Triangle budget:** ≤ 450 triangles.
- **UV guidance:** 512px timber texture, tiled/continuous along +X only when seams are not visible.

### `hanok_floor_2x2.glb`

- **Runtime destination:** `public/models/hanok/architecture/hanok_floor_2x2.glb`
- **Purpose:** raised daecheong-like wooden floor/deck module.
- **Dimensions:** 2.00m W × 2.00m D × 0.45m H.
- **Origin/pivot:** module footprint center at ground plane, Y = 0.
- **Snap behavior:** tile on 2.00m boundaries, which are compatible with the 0.5m grid; top walking surface is Y = 0.45m.
- **Materials:** `DALSORI_Timber_Warm`, `DALSORI_Stone` for small footings if included.
- **Triangle budget:** ≤ 1,200 triangles.
- **UV guidance:** 1024px maximum; plank detail should primarily come from normal/roughness variation, not dense geometry.

### `hanok_wall_plaster_A.glb`

- **Runtime destination:** `public/models/hanok/architecture/hanok_wall_plaster_A.glb`
- **Purpose:** infill wall bay framed by dark timber.
- **Dimensions:** 2.00m W × 0.18m D × 2.40m H.
- **Origin/pivot:** bottom-center on the rear wall plane; local +Z faces outward/front.
- **Snap behavior:** width spans a 2.00m bay; bottom aligns with deck/wall reference plane; repeat edge-to-edge along X.
- **Materials:** `DALSORI_Timber_Dark`, `DALSORI_Plaster`.
- **Triangle budget:** ≤ 850 triangles.
- **UV guidance:** 512–1024px; subtle plaster variation only, no high-frequency photo detail.

### `hanok_window_lattice_A.glb`

- **Runtime destination:** `public/models/hanok/windows/hanok_window_lattice_A.glb`
- **Purpose:** Korean-style lattice window for a wall bay.
- **Dimensions:** 1.50m W × 0.10m D × 1.50m H.
- **Origin/pivot:** bottom-center of the exterior/front plane; local +Z faces outward/front.
- **Snap behavior:** centers within a 2.00m wall bay; sill aligns at the specified local/world Y placement rather than changing the module pivot.
- **Materials:** `DALSORI_Timber_Dark`, `DALSORI_Hanji`.
- **Triangle budget:** ≤ 1,400 triangles.
- **UV guidance:** use 512px Hanji texture; maintain separate frame, lattice, and Hanji material assignments. Use sparse, readable lattice bars rather than dense micro-geometry.

### `hanok_door_A.glb`

- **Runtime destination:** `public/models/hanok/doors/hanok_door_A.glb`
- **Purpose:** single hinged hanok door visual.
- **Dimensions:** 1.00m W × 0.10m D × 2.10m H.
- **Origin/pivot:** hinge-side, floor-level corner. In runtime orientation, the closed door extends from the pivot along +X and its front faces +Z.
- **Snap behavior:** place the pivot at a door opening's hinge-side grid point; pair/mirror as an assembly decision, not by changing this asset's pivot.
- **Materials:** `DALSORI_Timber_Dark`, optional `DALSORI_Hanji`, `DALSORI_BlackMetal`.
- **Triangle budget:** ≤ 1,000 triangles.
- **UV guidance:** 512–1024px; maintain fittings as a separate material slot.
- **Integration note:** a future visual door mesh may rotate around this origin, but the existing transition interaction remains attached to a stable gameplay anchor—not to the mesh hierarchy.

### `hanok_roof_straight_A.glb`

- **Runtime destination:** `public/models/hanok/roof/hanok_roof_straight_A.glb`
- **Purpose:** straight eave/roof section that establishes the primary hanok silhouette.
- **Dimensions:** 4.00m W × 1.75m D × 1.50m H.
- **Origin/pivot:** bottom-center of the structural bay footprint, Y = 0; local +X is the repeat direction and +Z faces the eave/front.
- **Snap behavior:** repeat end-to-end every 4.00m along X; front/back edge and ridge-seat elevations must match adjacent straight modules.
- **Materials:** `DALSORI_RoofTile`, `DALSORI_Timber_Dark` for exposed underside.
- **Triangle budget:** ≤ 5,500 triangles.
- **UV guidance:** 1024px default. Suggest tile rhythm using instanced/repeated low-poly forms or baked normal detail—never hundreds of individually unique tiles.

### `hanok_roof_ridge_A.glb`

- **Runtime destination:** `public/models/hanok/roof/hanok_roof_ridge_A.glb`
- **Purpose:** ridge/end-cap junction that gives the roof its lifted, Korean hanok character.
- **v1 role:** `hanok_roof_ridge_A.glb` is a ridge termination/junction module, not a repeatable linear ridge-strip module. Do not rename it in v1; a future repeatable ridge asset may use `hanok_roof_ridge_straight_A.glb`.
- **Dimensions:** 1.75m W × 1.75m D × 1.30m H.
- **Origin/pivot:** bottom-center of the module footprint, Y = 0, centered on the ridge junction.
- **Snap behavior:** mates to roof-straight end seams and ridge seat; use at visible roof termination/junctions, not as a repeated full roof bay.
- **Materials:** `DALSORI_RoofTile`, `DALSORI_Timber_Dark`.
- **Triangle budget:** ≤ 7,000 triangles.
- **UV guidance:** 1024px maximum; reserve geometric effort for eave curvature and layered silhouette, not individual tile detail.

### `hanok_steps_A.glb`

- **Runtime destination:** `public/models/hanok/architecture/hanok_steps_A.glb`
- **Purpose:** stone access step from ground to a 0.45m raised deck.
- **Dimensions:** 1.50m W × 1.20m D × 0.45m H, using three 0.15m rises.
- **Origin/pivot:** bottom-center on the rear edge where it meets the deck; local +Z extends toward the approach/front.
- **Snap behavior:** rear top edge aligns to deck perimeter at Y = 0.45m; center on 0.5m grid positions.
- **Materials:** `DALSORI_Stone`.
- **Triangle budget:** ≤ 900 triangles.
- **UV guidance:** 512px stone texture; edge wear should be restrained and mostly normal/roughness detail.

## Primitive-to-GLB replacement map

| Existing primitive visual | Future GLB |
|---|---|
| `Pillar` in Courtyard/Atelier | `hanok_column_A.glb` |
| timber `Box` lintels/beams | `hanok_beam_A.glb` |
| raised deck `Box` | `hanok_floor_2x2.glb` |
| plaster wall `Box` | `hanok_wall_plaster_A.glb` |
| manually composed lattice/paper panels | `hanok_window_lattice_A.glb` |
| `PaperDoor` | `hanok_door_A.glb` |
| `HanokRoof` straight roof wings | `hanok_roof_straight_A.glb` |
| `HanokRoof` ridge/end details | `hanok_roof_ridge_A.glb` |
| future deck access geometry | `hanok_steps_A.glb` |

`src/objects/HanokElements.tsx` is visual-only and is the intended future replacement boundary. `Player.tsx`, `useGameStore.ts`, and `Overlays.tsx` must not be coupled to imported GLB mesh names.

## Procedural candidates

**Good Blender Python candidates:** column, beam, floor, plaster wall, and steps. They have stable dimensions, simple repeated forms, predictable UVs, and grid-aligned pivots.

**Art-sensitive assets:** lattice window, door, roof straight, and roof ridge. They need deliberate Joseon-inspired proportion, material breakup, hardware/lattice readability, and especially a non-generic eave silhouette. They should receive manual art review even if a script creates an initial base mesh.

## First GLB integration milestone

Build exactly one finished Doha Atelier structural bay:

```text
Column + Plaster Wall + Column + Beam + Floor
```

Use it to verify GLB loading, 2.00m bay snapping, world scale, material appearance, the 0.45m deck height, Doha/Dallae scale relationship, simple collider preservation, and browser performance. Keep the current primitive gameplay anchors and collider setup during this test; do not replace the full environment until the structural bay passes review.

Window and Door are intentionally excluded from this first test. They are the **second integration test**, after the basic structural modules pass review.
