import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useGameStore, type InteractionId } from '../store/useGameStore'
import { DALLAE_BILLBOARD } from '../config/characters'

const INTERACTIONS: Record<string, { point: [number, number, number], label: string, id: InteractionId }> = {
  courtyard: { point: [0, 1.6, -8], label: 'E — Open Atelier', id: 'atelier-door' },
  atelier: { point: [0, 1.1, -2], label: 'E — Play Record', id: 'turntable' },
  'atelier-return': { point: [0, 1.5, 8.3], label: 'E — Return to Courtyard', id: 'atelier-return' },
  garden: { point: [0, 1.6, 8], label: 'E — Return to Courtyard', id: 'courtyard-return' },
}
const dallae = { point: DALLAE_BILLBOARD.position, label: 'E — Talk', id: 'dallae' as InteractionId }

export function Player() {
  const { camera, gl } = useThree(); const keys = useRef(new Set<string>()); const yaw = useRef(0); const pitch = useRef(0)
  const location = useGameStore(s => s.location); const spawn = useGameStore(s => s.spawn); const paused = useGameStore(s => s.paused || s.dialogue); const setTarget = useGameStore(s => s.setTarget)
  useEffect(() => {
    const arrivals: Record<string, { position: [number, number, number], yaw: number }> = {
      'courtyard-start': { position: [0, 1.65, 5], yaw: 0 }, 'atelier-entry': { position: [0, 1.65, 5], yaw: 0 }, 'garden-entry': { position: [0, 1.65, -5], yaw: Math.PI },
      'courtyard-from-atelier': { position: [0, 1.65, -5.1], yaw: Math.PI }, 'courtyard-from-garden': { position: [5.1, 1.65, 0], yaw: Math.PI / 2 },
    }
    const arrival = arrivals[spawn]; camera.position.set(...arrival.position); yaw.current = arrival.yaw; pitch.current = 0; camera.rotation.set(0, yaw.current, 0)
  }, [location, spawn, camera])
  useEffect(() => {
    const down = (e: KeyboardEvent) => keys.current.add(e.code); const up = (e: KeyboardEvent) => keys.current.delete(e.code)
    const move = (e: MouseEvent) => { if (document.pointerLockElement === gl.domElement && !paused) { yaw.current -= e.movementX * .0022; pitch.current = THREE.MathUtils.clamp(pitch.current - e.movementY * .0022, -1.35, 1.35) } }
    window.addEventListener('keydown', down); window.addEventListener('keyup', up); window.addEventListener('mousemove', move)
    return () => { window.removeEventListener('keydown', down); window.removeEventListener('keyup', up); window.removeEventListener('mousemove', move) }
  }, [gl, paused])
  useFrame((_, delta) => {
    camera.rotation.set(pitch.current, yaw.current, 0, 'YXZ'); if (paused) return
    const move = new THREE.Vector3((keys.current.has('KeyD') ? 1 : 0) - (keys.current.has('KeyA') ? 1 : 0), 0, (keys.current.has('KeyS') ? 1 : 0) - (keys.current.has('KeyW') ? 1 : 0))
    if (move.lengthSq()) { move.normalize().applyAxisAngle(new THREE.Vector3(0, 1, 0), yaw.current).multiplyScalar(delta * 4.2); camera.position.add(move); camera.position.x = THREE.MathUtils.clamp(camera.position.x, -8.5, 8.5); camera.position.z = THREE.MathUtils.clamp(camera.position.z, -8.5, 8.5) }
    const gardenGate = { point: [7, 1.6, 0] as [number, number, number], label: 'E — Enter Moon Garden', id: 'garden-gate' as InteractionId }
    const candidates = location === 'atelier' ? [INTERACTIONS.atelier, INTERACTIONS['atelier-return'], dallae] : location === 'courtyard' ? [INTERACTIONS.courtyard, gardenGate] : [INTERACTIONS.garden]
    const ahead = new THREE.Vector3(); camera.getWorldDirection(ahead); let found: InteractionId | null = null
    for (const item of candidates) { const to = new THREE.Vector3(...item.point).sub(camera.position); if (to.length() < 3 && ahead.dot(to.normalize()) > .78) { found = item.id; break } }
    setTarget(found)
  })
  return null
}
