import { ENVIRONMENT } from '../config/environment'
import { HanokRoof, Lantern, PaperDoor } from '../objects/HanokElements'
import { Box, Pillar } from '../objects/Primitives'

const c = ENVIRONMENT.courtyard
export function HanokCourtyard() { return <group>
  <color attach="background" args={[c.background]}/><fog attach="fog" args={[c.fog, c.fogNear, c.fogFar]}/><ambientLight intensity={.75} color="#8798c7"/><directionalLight position={[-6, 10, 4]} intensity={1.25} color="#b8c6f5" castShadow/>
  <Box position={[0, -.12, 0]} args={[18, .24, 18]} color={c.earth}/>
  <Box position={[0, .03, -3.6]} args={[2.1, .06, 9.4]} color={c.stone}/>{[-.65, 0, .65].map(x => <Box key={x} position={[x, .08, -3.6]} args={[.48, .04, 9.2]} color="#b5aa98"/>)}
  <Box position={[0, .28, -7.25]} args={[15.8, .45, 3.1]} color={c.deck}/>{[-6,-4,-2,0,2,4,6].map(x => <Box key={x} position={[x, .53, -7.25]} args={[.08, .05, 3.05]} color="#765541"/>)}
  <Box position={[0, 1.75, -8.62]} args={[16.3, 3.1, .24]} color={c.plaster}/><Box position={[-8.1, 1.5, -5.6]} args={[.22, 2.8, 6.2]} color={c.plaster}/><Box position={[8.1, 1.5, -5.6]} args={[.22, 2.8, 6.2]} color={c.plaster}/>
  {[-7.2, -4.2, -1.35, 1.35, 4.2, 7.2].map(x => <Pillar key={x} position={[x, 1.65, -6.1]}/>)}
  <Box position={[0, 3.02, -6.15]} args={[16.2, .24, .3]} color={c.timber}/><Box position={[0, 3.15, -8.48]} args={[16.3, .2, .3]} color={c.timber}/>
  <PaperDoor position={[0, 1.62, -8.38]} timber={c.timber} paper="#e4ddce"/>
  {[-5.6, 5.6].map(x => <group key={x}><Box position={[x, 1.7, -8.36]} args={[2.8, 2.15, .08]} color="#ddd5c5"/>{[-.7, 0, .7].map(dx => <Box key={dx} position={[x + dx, 1.7, -8.28]} args={[.045, 2.1, .06]} color={c.timber}/>)}{[-.5,.2,.8].map(dy => <Box key={dy} position={[x, dy + 1, -8.28]} args={[2.75, .045, .06]} color={c.timber}/>)}</group>)}
  <HanokRoof position={[0, 3.55, -7.4]} width={17.2} depth={4.1} color={c.roof} ridgeColor={c.roofRidge}/>
  <Box position={[7.8, 1.55, 0]} args={[.2, 2.6, 2.25]} color={c.timber}/><PaperDoor position={[7.65, 1.55, 0]} width={1.8} height={2.05} timber={c.timber} paper="#d7c7d9"/>
  {[[-5, 1.8], [5, 1.7], [-6, -2.2]].map(([x,z], i) => <group key={i}><mesh position={[x,.06,z]} rotation={[-Math.PI/2,0,0]}><circleGeometry args={[1.15,18]}/><meshStandardMaterial color="#4d5a40" roughness={1}/></mesh><mesh position={[x + .25,.28,z]}><coneGeometry args={[.3,.6,7]}/><meshStandardMaterial color="#334032"/></mesh></group>)}
  <Box position={[-3.5, .48, -5.4]} args={[1.1,.8,.7]} color="#5b3b28"/><mesh position={[-3.5,.93,-5.4]} rotation={[-Math.PI/2,0,0]}><cylinderGeometry args={[.31,.31,.045,24]}/><meshStandardMaterial color="#17161d" roughness={.45}/></mesh>
  <Lantern position={[-2.8, 2.48, -6.3]} color={c.lantern}/><Lantern position={[2.8, 2.48, -6.3]} color={c.lantern}/><Lantern position={[6.9, 2.25, 1.1]} color="#d6b6ea"/>
</group> }
