#!/usr/bin/env node
import { readFileSync } from 'node:fs'

const glbPath = process.argv[2] ?? 'public/models/hanok/doors/hanok_door_A.glb'
const bytes = readFileSync(glbPath)
if (bytes.toString('utf8', 0, 4) !== 'glTF') throw new Error('Not a binary glTF file')
const jsonLength = bytes.readUInt32LE(12)
const gltf = JSON.parse(bytes.subarray(20, 20 + jsonLength).toString('utf8'))
const scene = gltf.scenes?.[gltf.scene ?? 0]
const roots = scene?.nodes ?? []
if (roots.length !== 1) throw new Error(`Expected exactly one scene root, found ${roots.length}`)
const rootIndex = roots[0]
const root = gltf.nodes?.[rootIndex]
if (!root || root.name !== 'hanok_door_A' || root.children?.length || root.mesh === undefined) throw new Error('Expected hanok_door_A to be the sole root mesh node')
const identity = (value, expected) => value === undefined || value.every((entry, index) => Math.abs(entry - expected[index]) < 1e-6)
if (!identity(root.translation, [0, 0, 0]) || !identity(root.rotation, [0, 0, 0, 1]) || !identity(root.scale, [1, 1, 1])) throw new Error('Door root transform is not identity')

const mesh = gltf.meshes[root.mesh]
let min = [Infinity, Infinity, Infinity]
let max = [-Infinity, -Infinity, -Infinity]
for (const primitive of mesh.primitives) {
  const accessor = gltf.accessors[primitive.attributes.POSITION]
  if (!accessor.min || !accessor.max) throw new Error('Missing POSITION bounds')
  for (let axis = 0; axis < 3; axis += 1) {
    min[axis] = Math.min(min[axis], accessor.min[axis])
    max[axis] = Math.max(max[axis], accessor.max[axis])
  }
}
const tolerance = 1e-5
if (Math.abs(min[0]) > tolerance || Math.abs(max[0] - 1) > tolerance || Math.abs(min[1]) > tolerance || Math.abs(max[1] - 2.1) > tolerance) throw new Error(`Door bounds do not match hinge-side production pivot: ${JSON.stringify({ min, max })}`)

// Three.js positive-Y rotation: (x, y, z) => (z, y, -x) at +90 degrees.
const hingeAtZero = [0, 0, 0]
const hingeAtNinety = [0, 0, 0]
const oppositeAtZero = [1, 0, 0]
const oppositeAtNinety = [0, 0, -1]
const triangleCount = mesh.primitives.reduce((sum, primitive) => sum + gltf.accessors[primitive.indices].count / 3, 0)
const result = { rootNode: root.name, rootTransform: { translation: root.translation ?? [0, 0, 0], rotation: root.rotation ?? [0, 0, 0, 1], scale: root.scale ?? [1, 1, 1] }, localMeshBounds: { min, max }, hingePivot: hingeAtZero, oppositeEdge: { degrees0: oppositeAtZero, degrees90: oppositeAtNinety }, hingeWorldPosition: { degrees0: hingeAtZero, degrees90: hingeAtNinety }, triangles: triangleCount, materials: mesh.primitives.map(primitive => gltf.materials[primitive.material]?.name) }
console.log(JSON.stringify(result, null, 2))
