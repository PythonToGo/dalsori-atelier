import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { useGameStore } from '../store/useGameStore'
import { Player } from './Player'
import { HanokCourtyard } from '../worlds/HanokCourtyard'
import { DohaAtelier } from '../worlds/DohaAtelier'
import { MoonGarden } from '../worlds/MoonGarden'

export function GameCanvas() {
  const location = useGameStore(s => s.location); const paused = useGameStore(s => s.paused || s.dialogue)
  return <Canvas shadows camera={{ fov: 72, near: .1, far: 70 }} dpr={[1, 1.5]} onClick={(e) => { if (!paused) e.currentTarget.requestPointerLock() }}>
    <Player /><Suspense fallback={null}>{location === 'courtyard' && <HanokCourtyard />}{location === 'atelier' && <DohaAtelier />}{location === 'garden' && <MoonGarden />}</Suspense>
  </Canvas>
}
