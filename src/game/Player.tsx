import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useGameStore, type InteractionId } from '../store/useGameStore'

const INTERACTIONS: Record<string, { point: [number, number, number], label: string, id: InteractionId }> = {
  courtyard: { point: [0, 1.6, -8], label: 'E — Open Atelier', id: 'atelier-door' },
  atelier: { point: [0, 1.1, -2], label: 'E — Play Record', id: 'turntable' },
  garden: { point: [0, 1.6, 8], label: 'E — Return to Courtyard', id: 'courtyard-return' },
}
const dallae = { point: [4, 1.3, -4] as [number, number, number], label: 'E — Talk', id: 'dallae' as InteractionId }

export function Player() {
  const { camera, gl } = useThree(); const keys = useRef(new Set<string>()); const yaw = useRef(0); const pitch = useRef(0)
  const location = useGameStore(s => s.location); const paused = useGameStore(s => s.paused || s.dialogue); const setTarget = useGameStore(s => s.setTarget)
  useEffect(() => {
    const initial: Record<string, [number, number, number]> = { courtyard: [0, 1.65, 5], atelier: [0, 1.65, 5], garden: [0, 1.65, -5] }
    camera.position.set(...initial[location]); yaw.current = location === 'garden' ? Math.PI : 0; pitch.current = 0; camera.rotation.set(0, yaw.current, 0)
  }, [location, camera])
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
    const candidates = location === 'atelier' ? [INTERACTIONS.atelier, dallae] : location === 'courtyard' ? [INTERACTIONS.courtyard, gardenGate] : [INTERACTIONS.garden]
    const ahead = new THREE.Vector3(); camera.getWorldDirection(ahead); let found: InteractionId | null = null
    for (const item of candidates) { const to = new THREE.Vector3(...item.point).sub(camera.position); if (to.length() < 3 && ahead.dot(to.normalize()) > .78) { found = item.id; break } }
    setTarget(found)
  })
  return null
}
