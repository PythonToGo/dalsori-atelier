"""Generate DALSORI Modular Hanok Kit v1 window and door GLBs.

Run from the repository root:
  blender --background --python tools/blender/generate_hanok_openings.py
"""
from __future__ import annotations

import json
from pathlib import Path

import bpy

ROOT = Path(__file__).resolve().parents[2]
WINDOW_OUTPUT = ROOT / "public/models/hanok/windows"
DOOR_OUTPUT = ROOT / "public/models/hanok/doors"
TOLERANCE = 0.001
MATERIALS = {
    "DALSORI_Timber_Dark": ((0.075, 0.045, 0.028, 1), 0.88),
    "DALSORI_Hanji": ((0.72, 0.65, 0.50, 1), 0.96),
    "DALSORI_BlackMetal": ((0.04, 0.04, 0.045, 1), 0.42),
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
    color, roughness = MATERIALS[name]
    result = bpy.data.materials.new(name)
    result.use_nodes = True
    shader = result.node_tree.nodes.get("Principled BSDF")
    shader.inputs["Base Color"].default_value = color
    shader.inputs["Roughness"].default_value = roughness
    shader.inputs["Metallic"].default_value = 0.7 if name == "DALSORI_BlackMetal" else 0.0
    return result


def cube(name: str, dimensions: tuple[float, float, float], location: tuple[float, float, float], mat: str, bevel: float = 0.0) -> bpy.types.Object:
    bpy.ops.mesh.primitive_cube_add(size=1, location=location)
    obj = bpy.context.object
    obj.name = name
    obj.dimensions = dimensions
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    obj.data.materials.append(material(mat))
    if bevel:
        modifier = obj.modifiers.new("edge_softening", "BEVEL")
        modifier.width, modifier.segments, modifier.limit_method = bevel, 1, "ANGLE"
        bpy.context.view_layer.objects.active = obj
        bpy.ops.object.modifier_apply(modifier=modifier.name)
    return obj


def cylinder(name: str, radius: float, depth: float, location: tuple[float, float, float], mat: str) -> bpy.types.Object:
    # Axis defaults to Blender Z. Rotate around X so the fitting projects through door depth (Y).
    bpy.ops.mesh.primitive_cylinder_add(vertices=12, radius=radius, depth=depth, location=location, rotation=(1.570796, 0, 0))
    obj = bpy.context.object
    obj.name = name
    obj.data.materials.append(material(mat))
    bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
    return obj


def join_asset(root_name: str, parts: list[bpy.types.Object]) -> bpy.types.Object:
    bpy.ops.object.select_all(action="DESELECT")
    for part in parts:
        part.select_set(True)
    bpy.context.view_layer.objects.active = parts[0]
    bpy.ops.object.join()
    result = bpy.context.object
    result.name, result.data.name = root_name, f"{root_name}_mesh"
    bpy.context.scene.cursor.location = (0, 0, 0)
    bpy.ops.object.origin_set(type="ORIGIN_CURSOR")
    bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
    return result


def window_asset() -> bpy.types.Object:
    # Blender front is -Y and the exterior/front plane is Y=0. Exporter maps it to runtime +Z.
    parts = [
        cube("window_outer_left", (.12, .10, 1.50), (-.69, .05, .75), "DALSORI_Timber_Dark", .005),
        cube("window_outer_right", (.12, .10, 1.50), (.69, .05, .75), "DALSORI_Timber_Dark", .005),
        cube("window_outer_bottom", (1.50, .10, .12), (0, .05, .06), "DALSORI_Timber_Dark", .005),
        cube("window_outer_top", (1.50, .10, .12), (0, .05, 1.44), "DALSORI_Timber_Dark", .005),
        cube("window_hanji", (1.22, .02, 1.22), (0, .09, .75), "DALSORI_Hanji"),
    ]
    # A sparse five-by-five lattice, with an inset interior frame, remains legible at first-person distance.
    for i, x in enumerate((-.48, -.24, 0, .24, .48)):
        parts.append(cube(f"window_lattice_vertical_{i + 1}", (.035, .035, 1.18), (x, .018, .75), "DALSORI_Timber_Dark", .002))
    for i, z in enumerate((.31, .54, .75, .96, 1.19)):
        parts.append(cube(f"window_lattice_horizontal_{i + 1}", (1.18, .035, .035), (0, .018, z), "DALSORI_Timber_Dark", .002))
    parts.append(cube("window_inner_left", (.055, .06, 1.25), (-.60, .03, .75), "DALSORI_Timber_Dark", .003))
    parts.append(cube("window_inner_right", (.055, .06, 1.25), (.60, .03, .75), "DALSORI_Timber_Dark", .003))
    return join_asset("hanok_window_lattice_A", parts)


def door_asset() -> bpy.types.Object:
    # Hinge-side, floor-level pivot is local origin. Closed slab extends +X; front is Blender -Y.
    parts = [
        cube("door_hinge_stile", (.10, .10, 2.10), (.05, .05, 1.05), "DALSORI_Timber_Dark", .005),
        cube("door_latch_stile", (.10, .10, 2.10), (.95, .05, 1.05), "DALSORI_Timber_Dark", .005),
        cube("door_top_rail", (1.00, .10, .10), (.50, .05, 2.05), "DALSORI_Timber_Dark", .005),
        cube("door_bottom_rail", (1.00, .10, .10), (.50, .05, .05), "DALSORI_Timber_Dark", .005),
    ]
    for i, x in enumerate((.17, .33, .50, .67, .83)):
        parts.append(cube(f"door_panel_{i + 1}", (.15, .06, 1.78), (x, .055, 1.05), "DALSORI_Timber_Dark", .003))
    for i, z in enumerate((.42, 1.65)):
        parts.append(cube(f"door_hinge_plate_{i + 1}", (.13, .025, .15), (.075, .0125, z), "DALSORI_BlackMetal", .002))
    parts.append(cylinder("door_ring_handle", .09, .035, (.76, .0175, 1.12), "DALSORI_BlackMetal"))
    return join_asset("hanok_door_A", parts)


def validate(asset: bpy.types.Object, expected: tuple[float, float, float], materials: tuple[str, ...], budget: int, hinge: bool = False) -> dict:
    bpy.context.view_layer.update()
    actual = tuple(round(value, 4) for value in asset.dimensions)
    if any(abs(got - wanted) > TOLERANCE for got, wanted in zip(actual, expected)):
        raise RuntimeError(f"{asset.name}: dimensions {actual} do not match {expected}")
    if any(abs(value) > TOLERANCE for value in asset.location) or any(abs(value - 1) > TOLERANCE for value in asset.scale) or any(abs(value) > TOLERANCE for value in asset.rotation_euler):
        raise RuntimeError(f"{asset.name}: root transform is not applied")
    actual_materials = {slot.material.name for slot in asset.material_slots if slot.material}
    if not set(materials).issubset(actual_materials):
        raise RuntimeError(f"{asset.name}: missing materials {set(materials) - actual_materials}")
    asset.data.calc_loop_triangles()
    triangles = len(asset.data.loop_triangles)
    if triangles > budget or not asset.data.vertices:
        raise RuntimeError(f"{asset.name}: invalid topology ({triangles}/{budget} triangles)")
    if hinge:
        xs = [vertex.co.x for vertex in asset.data.vertices]
        zs = [vertex.co.z for vertex in asset.data.vertices]
        if min(xs) < -TOLERANCE or abs(min(zs)) > TOLERANCE:
            raise RuntimeError(f"{asset.name}: hinge pivot does not occupy lower-left origin")
        duplicate = asset.copy()
        duplicate.data = asset.data.copy()
        bpy.context.collection.objects.link(duplicate)
        duplicate.rotation_euler[2] = 1.570796
        bpy.context.view_layer.update()
        bpy.data.objects.remove(duplicate, do_unlink=True)
    print(f"{asset.name}: dimensions PASS {actual}; pivot PASS; materials PASS; triangles {triangles}/{budget} PASS")
    return {"dimensions": {"width": actual[0], "height": actual[2], "depth": actual[1]}, "materials": sorted(actual_materials), "triangles": triangles, "root_transform": {"location": [0, 0, 0], "rotation": [0, 0, 0], "scale": [1, 1, 1]}}


def export(asset: bpy.types.Object, path: Path) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    bpy.ops.object.select_all(action="DESELECT")
    asset.select_set(True)
    bpy.context.view_layer.objects.active = asset
    bpy.ops.export_scene.gltf(filepath=str(path), export_format="GLB", use_selection=True, export_materials="EXPORT", export_cameras=False, export_lights=False, export_animations=False)


def produce(filename: str, factory, expected, required_materials, budget: int, output: Path, hinge: bool = False) -> None:
    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.object.delete(use_global=False)
    asset = factory()
    metadata = validate(asset, expected, required_materials, budget, hinge)
    export(asset, output / filename)
    metadata["file"] = filename
    manifest = {"generator": "tools/blender/generate_hanok_openings.py", "assets": [metadata]}
    (output / "manifest.json").write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
    print(f"{asset.name}: export PASS -> {output / filename}")


def main() -> None:
    clean_scene()
    print("[DALSORI OPENINGS VALIDATION]")
    produce("hanok_window_lattice_A.glb", window_asset, (1.50, .10, 1.50), ("DALSORI_Timber_Dark", "DALSORI_Hanji"), 1400, WINDOW_OUTPUT)
    produce("hanok_door_A.glb", door_asset, (1.00, .10, 2.10), ("DALSORI_Timber_Dark", "DALSORI_BlackMetal"), 1000, DOOR_OUTPUT, hinge=True)
    print("[DALSORI OPENINGS VALIDATION COMPLETE]")


if __name__ == "__main__":
    main()
