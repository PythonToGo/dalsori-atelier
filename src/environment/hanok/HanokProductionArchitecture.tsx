import { HanokBeam } from './HanokBeam'
import { HanokColumn } from './HanokColumn'
import { HanokFloor } from './HanokFloor'
import { HanokDoor } from './HanokDoor'
import { HanokRoofRidge, HanokRoofStraight } from './HanokRoof'
import { HanokWallPlaster } from './HanokWallPlaster'
import { HanokWindow } from './HanokWindow'

// Visual-only modular layer. Gameplay anchors and simple colliders remain in the existing world components.
export function AtelierGlbArchitecture() { return <group>
  {[-7, -5, -3, -1, 1, 3, 5, 7].map(x => <HanokFloor key={x} position={[x, 0, 3]}/>)}
  {[-8, -6, -4, -2, 0, 2, 4, 6, 8].map(x => <HanokColumn key={x} position={[x, .45, -7.85]}/>)}
  {[-8, -6, -4, -2, 0, 2, 4, 6].map(x => <HanokBeam key={x} position={[x, 3.45, -7.85]}/>)}
  {[-7, -5, -3, -1, 1, 3, 5, 7].map(x => <HanokWallPlaster key={x} position={[x, .45, -8.08]}/>)}
  <HanokWindow position={[-5.6, .45, -8.2]}/><HanokWindow position={[4.4, .45, -8.2]}/>
  <HanokDoor position={[-1, 0, 8.23]}/><HanokDoor position={[1, 0, 8.23]} rotation={[0, Math.PI, 0]}/>
  {[-6, -2, 2, 6].map(x => <HanokRoofStraight key={x} position={[x, 3.45, -7.25]}/>)}
  <HanokRoofRidge position={[-8, 3.45, -7.25]}/><HanokRoofRidge position={[8, 3.45, -7.25]}/>
</group> }
export function CourtyardGlbArchitecture() { return <group>
  {[-7, -5, -3, -1, 1, 3, 5, 7].map(x => <HanokFloor key={x} position={[x, 0, -7.25]}/>)}
  {[-8, -6, -4, -2, 0, 2, 4, 6, 8].map(x => <HanokColumn key={x} position={[x, .45, -8.05]}/>)}
  {[-8, -6, -4, -2, 0, 2, 4, 6].map(x => <HanokBeam key={x} position={[x, 3.45, -8.05]}/>)}
  {[-7, -5, -3, -1, 1, 3, 5, 7].map(x => <HanokWallPlaster key={x} position={[x, .45, -8.25]}/>)}
  <HanokWindow position={[-5.6, .45, -8.35]}/><HanokWindow position={[4.4, .45, -8.35]}/>
  <HanokDoor position={[-1, .45, -8.25]}/><HanokDoor position={[1, .45, -8.25]} rotation={[0, Math.PI, 0]}/>
  {[-6, -2, 2, 6].map(x => <HanokRoofStraight key={x} position={[x, 3.45, -7.25]}/>)}
  <HanokRoofRidge position={[-8, 3.45, -7.25]}/><HanokRoofRidge position={[8, 3.45, -7.25]}/>
</group> }
