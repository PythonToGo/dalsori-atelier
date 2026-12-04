import { Html } from '@react-three/drei'
import { HanokBeam } from './HanokBeam'
import { HanokColumn } from './HanokColumn'
import { HanokFloor } from './HanokFloor'
import { HanokWallPlaster } from './HanokWallPlaster'

// Approved 2m bay: all placement values preserve the authored GLB scale and pivots.
const bay = { floor: [5, 0, 3] as const, wall: [5, .45, 2] as const, leftColumn: [4, .45, 2.09] as const, rightColumn: [6, .45, 2.09] as const, beam: [4, 3.45, 2.09] as const }

export function isHanokStructuralTestEnabled() {
  return import.meta.env.DEV && new URLSearchParams(window.location.search).has('hanokTest')
}

export function HanokStructuralTestBay() { return <group>
  <HanokFloor position={bay.floor}/><HanokWallPlaster position={bay.wall}/>
  <HanokColumn position={bay.leftColumn}/><HanokColumn position={bay.rightColumn}/><HanokBeam position={bay.beam}/>
  <Html position={[5, 3.85, 2.15]} center distanceFactor={10} style={{ color: '#f0d4a0', fontFamily: 'monospace', fontSize: '10px', letterSpacing: '.08em', pointerEvents: 'none', whiteSpace: 'nowrap' }}>
    STRUCTURAL TEST · 2.00m BAY · GLB ×5
  </Html>
</group> }
