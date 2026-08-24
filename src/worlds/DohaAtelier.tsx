import { DallaeBillboard } from '../characters/DallaeBillboard'
import { DohaBillboard } from '../characters/DohaBillboard'
import { ENVIRONMENT } from '../config/environment'
import { HanokRoof, Lantern, PaperDoor } from '../objects/HanokElements'
import { Box, Pillar } from '../objects/Primitives'

const a = ENVIRONMENT.atelier
export function DohaAtelier() { return <group>
  <color attach="background" args={[a.background]}/><fog attach="fog" args={[a.fog, a.fogNear, a.fogFar]}/><ambientLight intensity={.3} color="#ba9276"/><pointLight position={[0,2.7,-1.5]} intensity={13} distance={7} color={a.amber}/><pointLight position={[0,1.8,-2]} intensity={8} distance={4} color="#f0b567"/>
  <Box position={[0,-.12,0]} args={[18,.24,18]} color={a.floor}/>{[-7,-5,-3,-1,1,3,5,7].map(x => <Box key={x} position={[x,.03,0]} args={[.07,.03,17.6]} color="#76503b"/>)}
  <Box position={[0,1.65,-8.5]} args={[18,3.3,.22]} color={a.plaster}/><Box position={[-8.5,1.65,0]} args={[.22,3.3,18]} color={a.plaster}/><Box position={[8.5,1.65,0]} args={[.22,3.3,18]} color={a.plaster}/>
  {[-8, -4, 0, 4, 8].map(x => <Pillar key={x} position={[x,1.65,-8.25]}/>)}{[-6,0,6].map(z => <group key={z}><Pillar position={[-8.25,1.65,z]}/><Pillar position={[8.25,1.65,z]}/></group>)}
  <Box position={[0,3.12,-8.2]} args={[17,.22,.26]} color={a.timber}/><Box position={[0,3.1,0]} args={[.24,.22,17]} color={a.timber}/><HanokRoof position={[0,3.55,-1.3]} width={17.1} depth={14.4} color="#251e20" ridgeColor="#151417"/>
  <PaperDoor position={[0,1.5,8.3]} width={2.2} height={2.1} timber={a.timber} paper="#e4d5bb"/><Lantern position={[-1.55,2.35,8.05]} color="#e8a65d"/><Lantern position={[1.55,2.35,8.05]} color="#e8a65d"/>
  <Box position={[0,.74,-2]} args={[3.4,.12,1.7]} color="#643f2e"/><Box position={[-1.35,.36,-2]} args={[.16,.72,.16]} color={a.timber}/><Box position={[1.35,.36,-2]} args={[.16,.72,.16]} color={a.timber}/><Box position={[0,.95,-2]} args={[1.25,.1,1.08]} color="#151318"/><mesh position={[0,1.03,-2]} rotation={[-Math.PI/2,0,0]}><cylinderGeometry args={[.42,.42,.045,32]}/><meshStandardMaterial color="#111116" roughness={.4}/></mesh><mesh position={[0,1.07,-2]} rotation={[-Math.PI/2,0,0]}><cylinderGeometry args={[.11,.11,.055,24]}/><meshStandardMaterial color="#c9a76e"/></mesh>
  <Box position={[-5.2,1.25,-4.8]} args={[2.1,2.5,.45]} color="#3a2922"/><Box position={[-5.2,2.15,-4.48]} args={[2,.08,.18]} color="#79533a"/><Box position={[4.9,1.25,-4.8]} args={[2.1,2.5,.45]} color="#3a2922"/><Box position={[3.4,.43,-4.15]} args={[.9,.72,.75]} color="#69422d"/>
  {[-5.85,-5.35,-4.85,-4.35,4.25,4.75,5.25,5.75].map(x => <mesh key={x} position={[x,.48,-4.5]} rotation={[-Math.PI/2,0,0]}><cylinderGeometry args={[.2,.2,.04,24]}/><meshStandardMaterial color="#19161c"/></mesh>)}
  <Box position={[-2.9,1.75,-8.34]} args={[2.4,1.9,.06]} color="#e2d4bd"/>{[-3.65,-2.9,-2.15].map(x => <Box key={x} position={[x,1.75,-8.28]} args={[.05,1.85,.05]} color={a.timber}/>)}<Lantern position={[0,2.72,-2]} color={a.amber}/>
  <DohaBillboard/><DallaeBillboard/>
</group> }
