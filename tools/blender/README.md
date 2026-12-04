# DALSORI Blender procedural core kit

`generate_hanok_core.py` generates the five procedural-friendly structural assets defined in the authoritative [GLB specification](../../docs/specs/DALSORI_MODULAR_HANOK_GLB_V1.md): column, beam, 2×2 floor, plaster wall, and steps.

The concept sheets in `docs/concept/` define visual direction only. Dimensions, pivots, materials, grid rules, and runtime paths come from the Markdown specification.

## Requirements

Use a current Blender release with the built-in glTF 2.0 exporter. No third-party Blender add-ons are required.

## Run

From the repository root:

```bash
blender --background --python tools/blender/generate_hanok_core.py
```

On macOS, if Blender is installed as an application but is not on `PATH`:

```bash
/Applications/Blender.app/Contents/MacOS/Blender --background --python tools/blender/generate_hanok_core.py
```

The generator resets its working scene before every asset, validates the actual mesh dimensions/materials/triangles/root transforms, and overwrites only these generated runtime files:

```text
public/models/hanok/architecture/
├── hanok_column_A.glb
├── hanok_beam_A.glb
├── hanok_floor_2x2.glb
├── hanok_wall_plaster_A.glb
└── hanok_steps_A.glb
```

It does not modify React Three Fiber code. Review the validation output before any runtime integration.

## Opening modules

`generate_hanok_openings.py` separately generates the art-sensitive window and door modules, preserving their different validation needs—especially the door hinge pivot.

```bash
blender --background --python tools/blender/generate_hanok_openings.py
```

It produces `hanok_window_lattice_A.glb` and `hanok_door_A.glb` with a per-folder manifest only after successful Blender validation. It does not generate roof, prop, or garden assets and does not integrate either opening into R3F.

## Roof modules

```bash
blender --background --python tools/blender/generate_hanok_roof.py
```

This produces the approved straight roof and v1 ridge termination modules with a manifest in `public/models/hanok/roof/`. The generator targets broad eaves and layered underside geometry without high-density unique tile meshes.
