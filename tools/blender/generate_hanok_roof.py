"""Generate the two DALSORI Modular Hanok Kit v1 roof GLBs."""
from __future__ import annotations
import json
from pathlib import Path
import bpy

ROOT = Path(__file__).resolve().parents[2]
OUTPUT = ROOT / 'public/models/hanok/roof'
MATERIALS = {'DALSORI_RoofTile': ((0.045, .055, .085, 1), .72), 'DALSORI_Timber_Dark': ((.075, .045, .028, 1), .88)}
TOL = .001

def clear():
    bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete(use_global=False)
    for data in list(bpy.data.meshes): bpy.data.meshes.remove(data)
    for data in list(bpy.data.materials): bpy.data.materials.remove(data)

def mat(name):
    value = bpy.data.materials.get(name) or bpy.data.materials.new(name); value.use_nodes = True
    node = value.node_tree.nodes.get('Principled BSDF'); node.inputs['Base Color'].default_value, node.inputs['Roughness'].default_value, node.inputs['Metallic'].default_value = MATERIALS[name][0], MATERIALS[name][1], 0
    return value

def cube(name, dims, loc, material, bevel=0):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc); obj=bpy.context.object; obj.name=name; obj.dimensions=dims; bpy.ops.object.transform_apply(location=False, rotation=False, scale=True); obj.data.materials.append(mat(material))
    if bevel:
        mod=obj.modifiers.new('edge_softening','BEVEL'); mod.width=bevel; mod.segments=1; bpy.context.view_layer.objects.active=obj; bpy.ops.object.modifier_apply(modifier=mod.name)
    return obj

def prism(name, x_half, points, material):
    # points are clockwise Y/Z; generate an X-extruded prism.
    verts=[]
    for x in (-x_half, x_half): verts += [(x,y,z) for y,z in points]
    count=len(points); faces=[tuple(range(count)),tuple(range(count,2*count))]
    for i in range(count): faces.append((i,(i+1)%count,(i+1)%count+count,i+count))
    mesh=bpy.data.meshes.new(name+'_mesh'); mesh.from_pydata(verts,[],faces); mesh.materials.append(mat(material)); obj=bpy.data.objects.new(name,mesh); bpy.context.collection.objects.link(obj); return obj

def join(name, parts):
    bpy.ops.object.select_all(action='DESELECT')
    for p in parts: p.select_set(True)
    bpy.context.view_layer.objects.active=parts[0]; bpy.ops.object.join(); obj=bpy.context.object; obj.name=name; obj.data.name=name+'_mesh'; bpy.context.scene.cursor.location=(0,0,0); bpy.ops.object.origin_set(type='ORIGIN_CURSOR'); bpy.ops.object.transform_apply(location=False,rotation=True,scale=True); return obj

def roof_straight():
    # 4.00 W x 1.75 D x 1.50 H; broad eaves + exposed timber underside.
    front=[(-.875,.18),(0,1.50),(0,1.32),(-.875,0)]
    back=[(0,1.50),(.875,.18),(.875,0),(0,1.32)]
    parts=[prism('roof_front_tiles',2,front,'DALSORI_RoofTile'), prism('roof_back_tiles',2,back,'DALSORI_RoofTile'), cube('roof_ridge',(4,.16,.12),(0,0,1.44),'DALSORI_RoofTile',.02)]
    for x in (-1.5,-.5,.5,1.5): parts.append(cube('roof_underside_'+str(x),(.10,1.68,.10),(x,0,.05),'DALSORI_Timber_Dark',.01))
    return join('hanok_roof_straight_A',parts)

def roof_ridge():
    # v1 termination/junction cap, not a repeatable ridge strip.
    front=[(-.875,.14),(0,1.30),(0,1.14),(-.875,0)]
    back=[(0,1.30),(.875,.14),(.875,0),(0,1.14)]
    parts=[prism('ridge_front_tiles',.875,front,'DALSORI_RoofTile'), prism('ridge_back_tiles',.875,back,'DALSORI_RoofTile'), cube('ridge_cap',(1.75,.18,.12),(0,0,1.24),'DALSORI_RoofTile',.02), cube('ridge_underside',(1.55,1.55,.10),(0,0,.05),'DALSORI_Timber_Dark')]
    return join('hanok_roof_ridge_A',parts)

ASSETS=(('hanok_roof_straight_A.glb',roof_straight,(4,1.75,1.5),('DALSORI_RoofTile','DALSORI_Timber_Dark'),5500),('hanok_roof_ridge_A.glb',roof_ridge,(1.75,1.75,1.3),('DALSORI_RoofTile','DALSORI_Timber_Dark'),7000))

def validate(obj, expected, names, budget):
    bpy.context.view_layer.update(); dims=tuple(round(v,4) for v in obj.dimensions)
    if any(abs(a-b)>TOL for a,b in zip(dims,expected)): raise RuntimeError(f'{obj.name}: {dims} != {expected}')
    if any(abs(v)>TOL for v in obj.location) or any(abs(v-1)>TOL for v in obj.scale): raise RuntimeError(f'{obj.name}: unapplied root transform')
    actual={slot.material.name for slot in obj.material_slots if slot.material}
    if not set(names).issubset(actual): raise RuntimeError(f'{obj.name}: materials {actual}')
    obj.data.calc_loop_triangles(); tris=len(obj.data.loop_triangles)
    if tris>budget or not obj.data.vertices: raise RuntimeError(f'{obj.name}: triangles {tris}/{budget}')
    print(f'{obj.name}: dimensions PASS {dims}; transforms PASS; materials PASS; triangles {tris}/{budget} PASS')
    return {'dimensions':{'width':dims[0],'depth':dims[1],'height':dims[2]},'materials':sorted(actual),'triangles':tris,'root_transform':{'location':[0,0,0],'rotation':[0,0,0],'scale':[1,1,1]}}

def main():
    clear(); OUTPUT.mkdir(parents=True,exist_ok=True); manifest={'generator':'tools/blender/generate_hanok_roof.py','assets':[]}; print('[DALSORI ROOF VALIDATION]')
    for file,factory,expected,names,budget in ASSETS:
        bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete(use_global=False); asset=factory(); data=validate(asset,expected,names,budget)
        bpy.ops.object.select_all(action='DESELECT'); asset.select_set(True); bpy.context.view_layer.objects.active=asset
        bpy.ops.export_scene.gltf(filepath=str(OUTPUT/file),export_format='GLB',use_selection=True,export_materials='EXPORT',export_cameras=False,export_lights=False,export_animations=False)
        data['file']=file; manifest['assets'].append(data); print(f'{asset.name}: export PASS -> {OUTPUT/file}')
    (OUTPUT/'manifest.json').write_text(json.dumps(manifest,indent=2)+'\n'); print('[DALSORI ROOF VALIDATION COMPLETE]')
if __name__=='__main__': main()
