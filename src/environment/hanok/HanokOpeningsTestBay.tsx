import { Html } from '@react-three/drei'
import { HanokBeam } from './HanokBeam'
import { HanokColumn } from './HanokColumn'
import { HanokDoor } from './HanokDoor'
import { HanokFloor } from './HanokFloor'
import { HanokWindow } from './HanokWindow'
import { HanokRoofRidge, HanokRoofStraight } from './HanokRoof'

const openings = {
  windowFloor: [-1, 0, 3] as const, windowLeft: [-2, .45, 2.09] as const, windowRight: [0, .45, 2.09] as const, windowBeam: [-2, 3.45, 2.09] as const, window: [-1, .45, 2] as const,
  doorFloor: [1, 0, 3] as const, doorLeft: [0, .45, 2.09] as const, doorRight: [2, .45, 2.09] as const, doorBeam: [0, 3.45, 2.09] as const, door: [0, .45, 2] as const,
}

export function isHanokOpeningsTestEnabled() {
  const query = new URLSearchParams(window.location.search)
  return import.meta.env.DEV && (query.has('hanokOpeningsTest') || query.has('hanokCompleteTest'))
}

export function HanokOpeningsTestBay() {
  const doorOpen = new URLSearchParams(window.location.search).has('hanokDoorOpen')
  const complete = new URLSearchParams(window.location.search).has('hanokCompleteTest')
  return <group>
    <HanokFloor position={openings.windowFloor}/><HanokColumn position={openings.windowLeft}/><HanokColumn position={openings.windowRight}/><HanokBeam position={openings.windowBeam}/><HanokWindow position={openings.window}/>
    <HanokFloor position={openings.doorFloor}/><HanokColumn position={openings.doorLeft}/><HanokColumn position={openings.doorRight}/><HanokBeam position={openings.doorBeam}/><HanokDoor position={openings.door} rotation={[0, doorOpen ? Math.PI / 2 : 0, 0]}/>
    <Html position={[-1, 3.8, 2.15]} center distanceFactor={10} style={{ color: '#f0d4a0', fontFamily: 'monospace', fontSize: '10px', letterSpacing: '.08em', pointerEvents: 'none', whiteSpace: 'nowrap' }}>OPENING TEST · WINDOW BAY</Html>
    <Html position={[1, 3.8, 2.15]} center distanceFactor={10} style={{ color: '#f0d4a0', fontFamily: 'monospace', fontSize: '10px', letterSpacing: '.08em', pointerEvents: 'none', whiteSpace: 'nowrap' }}>OPENING TEST · DOOR {doorOpen ? '90°' : '0°'}</Html>
    {complete && <><HanokRoofStraight position={[-2, 3.45, 2.9]}/><HanokRoofStraight position={[2, 3.45, 2.9]}/><HanokRoofRidge position={[0, 3.45, 2.9]}/><Html position={[0, 5.2, 2.9]} center distanceFactor={10} style={{ color: '#f0d4a0', fontFamily: 'monospace', fontSize: '10px', pointerEvents: 'none' }}>COMPLETE HANOK MODULE TEST</Html></>}
  </group>
}
