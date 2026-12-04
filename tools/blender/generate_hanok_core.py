"""Generate the five procedural DALSORI Modular Hanok Kit v1 structural GLBs.

Run from the repository root with Blender's bundled Python:
  blender --background --python tools/blender/generate_hanok_core.py
"""

from __future__ import annotations

import math
import json
from pathlib import Path

import bpy


ROOT = Path(__file__).resolve().parents[2]
OUTPUT = ROOT / "public/models/hanok/architecture"
TOLERANCE = 0.001
MATERIALS = {
    "DALSORI_Timber_Dark": ((0.075, 0.045, 0.028, 1), 0.88),
    "DALSORI_Timber_Warm": ((0.20, 0.095, 0.042, 1), 0.82),
    "DALSORI_Plaster": ((0.62, 0.54, 0.43, 1), 0.96),
    "DALSORI_Stone": ((0.24, 0.23, 0.21, 1), 0.90),
}


def clean_scene() -> None:
    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.object.delete(use_global=False)
    for mesh in list(bpy.data.meshes):
        bpy.data.meshes.remove(mesh)
    for value in list(bpy.data.materials):
        bpy.data.materials.remove(value)


def material(name: str) -> bpy.types.Material:
    existing = bpy.data.materials.get(name)
    if existing:
        return existing
    base, roughness = MATERIALS[name]
    value = bpy.data.materials.new(name)
    value.use_nodes = True
    principled = value.node_tree.nodes.get("Principled BSDF")
    principled.inputs["Base Color"].default_value = base
    principled.inputs["Roughness"].default_value = roughness
    principled.inputs["Metallic"].default_value = 0.0
    return value


def cube(name: str, dimensions: tuple[float, float, float], location: tuple[float, float, float], mat: str, bevel: float = 0.0) -> bpy.types.Object:
    bpy.ops.mesh.primitive_cube_add(size=1, location=location)
    obj = bpy.context.object
    obj.name = name
    obj.dimensions = dimensions
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    obj.data.materials.append(material(mat))
    if bevel:
        modifier = obj.modifiers.new("edge_softening", "BEVEL")
        modifier.width = bevel
        modifier.segments = 1
        modifier.limit_method = "ANGLE"
        bpy.context.view_layer.objects.active = obj
        bpy.ops.object.modifier_apply(modifier=modifier.name)
    return obj


def join_asset(root_name: str, parts: list[bpy.types.Object]) -> bpy.types.Object:
    bpy.ops.object.select_all(action="DESELECT")
    for part in parts:
        part.select_set(True)
    bpy.context.view_layer.objects.active = parts[0]
    bpy.ops.object.join()
    asset = bpy.context.object
    asset.name = root_name
    asset.data.name = f"{root_name}_mesh"
    bpy.context.scene.cursor.location = (0, 0, 0)
    bpy.ops.object.origin_set(type="ORIGIN_CURSOR")
    bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
    return asset


def asset_column() -> bpy.types.Object:
    # Z-up Blender coordinates; local origin is floor center.
    return join_asset("hanok_column_A", [
        cube("column_footing", (0.30, 0.30, 0.15), (0, 0, 0.075), "DALSORI_Stone", 0.012),
        cube("column_timber", (0.24, 0.24, 2.85), (0, 0, 1.575), "DALSORI_Timber_Dark", 0.01),
    ])


def asset_beam() -> bpy.types.Object:
    # Origin is left-end center. The mesh spans X = 0 through X = 2.00.
    return join_asset("hanok_beam_A", [
        cube("beam_timber", (2.00, 0.25, 0.30), (1.00, 0, 0), "DALSORI_Timber_Dark", 0.008),
    ])


def asset_floor() -> bpy.types.Object:
    parts = [cube("floor_base", (2.00, 2.00, 0.34), (0, 0, 0.17), "DALSORI_Timber_Warm")]
    for index in range(5):
        x = -0.8 + index * 0.4
        parts.append(cube(f"floor_plank_{index + 1}", (0.37, 2.00, 0.11), (x, 0, 0.395), "DALSORI_Timber_Warm", 0.006))
    for x in (-0.72, 0.72):
        for y in (-0.72, 0.72):
            parts.append(cube(f"floor_footing_{x}_{y}", (0.22, 0.22, 0.10), (x, y, 0.05), "DALSORI_Stone", 0.008))
    return join_asset("hanok_floor_2x2", parts)


def asset_wall() -> bpy.types.Object:
    # Rear wall plane is Blender +Y = 0; visual front faces Blender -Y.
    parts = [
        cube("wall_plaster", (1.64, 0.10, 2.04), (0, -0.09, 1.20), "DALSORI_Plaster"),
        cube("wall_post_left", (0.18, 0.18, 2.40), (-0.91, -0.09, 1.20), "DALSORI_Timber_Dark", 0.006),
        cube("wall_post_right", (0.18, 0.18, 2.40), (0.91, -0.09, 1.20), "DALSORI_Timber_Dark", 0.006),
        cube("wall_rail_bottom", (2.00, 0.18, 0.18), (0, -0.09, 0.09), "DALSORI_Timber_Dark", 0.006),
        cube("wall_rail_top", (2.00, 0.18, 0.18), (0, -0.09, 2.31), "DALSORI_Timber_Dark", 0.006),
        cube("wall_rail_mid", (1.64, 0.12, 0.12), (0, -0.12, 1.20), "DALSORI_Timber_Dark", 0.004),
    ]
    return join_asset("hanok_wall_plaster_A", parts)


def asset_steps() -> bpy.types.Object:
    # Rear deck edge is Blender Y = 0; approach/front extends toward Blender -Y.
    return join_asset("hanok_steps_A", [
        cube("steps_lower", (1.50, 1.20, 0.15), (0, -0.60, 0.075), "DALSORI_Stone", 0.01),
        cube("steps_middle", (1.50, 0.80, 0.15), (0, -0.40, 0.225), "DALSORI_Stone", 0.01),
        cube("steps_top", (1.50, 0.40, 0.15), (0, -0.20, 0.375), "DALSORI_Stone", 0.01),
    ])


ASSETS = (
    ("hanok_column_A.glb", asset_column, (0.30, 0.30, 3.00), ("DALSORI_Timber_Dark", "DALSORI_Stone"), 650),
    ("hanok_beam_A.glb", asset_beam, (2.00, 0.25, 0.30), ("DALSORI_Timber_Dark",), 450),
    ("hanok_floor_2x2.glb", asset_floor, (2.00, 2.00, 0.45), ("DALSORI_Timber_Warm", "DALSORI_Stone"), 1200),
    ("hanok_wall_plaster_A.glb", asset_wall, (2.00, 0.18, 2.40), ("DALSORI_Timber_Dark", "DALSORI_Plaster"), 850),
    ("hanok_steps_A.glb", asset_steps, (1.50, 1.20, 0.45), ("DALSORI_Stone",), 900),
)


def validate(asset: bpy.types.Object, expected: tuple[float, float, float], materials: tuple[str, ...], budget: int) -> dict:
    bpy.context.view_layer.update()
    actual = tuple(round(value, 4) for value in asset.dimensions)
    if any(abs(got - wanted) > TOLERANCE for got, wanted in zip(actual, expected)):
        raise RuntimeError(f"{asset.name}: dimensions {actual} do not match {expected}")
    if any(abs(value) > TOLERANCE for value in asset.location) or any(abs(value - 1) > TOLERANCE for value in asset.scale):
        raise RuntimeError(f"{asset.name}: root transform is not applied: location={tuple(asset.location)}, scale={tuple(asset.scale)}")
    actual_materials = {slot.material.name for slot in asset.material_slots if slot.material}
    if not set(materials).issubset(actual_materials):
        raise RuntimeError(f"{asset.name}: missing required materials {set(materials) - actual_materials}")
    asset.data.calc_loop_triangles()
    triangles = len(asset.data.loop_triangles)
    if triangles > budget:
        raise RuntimeError(f"{asset.name}: {triangles} triangles exceed budget {budget}")
    if not asset.data.vertices:
        raise RuntimeError(f"{asset.name}: mesh has no geometry")
    print(f"{asset.name}: dimensions PASS {actual}; origin/transforms PASS; materials PASS; triangles {triangles}/{budget} PASS")
    return {
        "dimensions": {"width": actual[0], "height": actual[2], "depth": actual[1]},
        "materials": sorted(actual_materials),
        "triangles": triangles,
        "root_transform": {"location": [0, 0, 0], "rotation": [0, 0, 0], "scale": [1, 1, 1]},
    }


def export(asset: bpy.types.Object, filepath: Path) -> None:
    bpy.ops.object.select_all(action="DESELECT")
    asset.select_set(True)
    bpy.context.view_layer.objects.active = asset
    bpy.ops.export_scene.gltf(filepath=str(filepath), export_format="GLB", use_selection=True, export_materials="EXPORT", export_cameras=False, export_lights=False, export_animations=False)


def main() -> None:
    OUTPUT.mkdir(parents=True, exist_ok=True)
    clean_scene()
    manifest = {"generator": "tools/blender/generate_hanok_core.py", "assets": []}
    print("[DALSORI GLB VALIDATION]")
    for filename, factory, expected, materials, budget in ASSETS:
        bpy.ops.object.select_all(action="SELECT")
        bpy.ops.object.delete(use_global=False)
        asset = factory()
        metadata = validate(asset, expected, materials, budget)
        export(asset, OUTPUT / filename)
        metadata["file"] = filename
        manifest["assets"].append(metadata)
        print(f"{asset.name}: export PASS -> {OUTPUT / filename}")
    (OUTPUT / "manifest.json").write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
    print(f"manifest: export PASS -> {OUTPUT / 'manifest.json'}")
    print("[DALSORI GLB VALIDATION COMPLETE]")


if __name__ == "__main__":
    main()
