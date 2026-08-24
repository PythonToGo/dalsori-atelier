import { ENVIRONMENT } from '../config/environment'
import { HanokRoof, Lantern, PaperDoor } from '../objects/HanokElements'
import { Box } from '../objects/Primitives'

const g = ENVIRONMENT.garden
export function MoonGarden() { return <group>
  <color attach="background" args={[g.background]}/><fog attach="fog" args={[g.fog, g.fogNear, g.fogFar]}/><ambientLight intensity={.45} color="#6f7bce"/><directionalLight position={[-4,8,-5]} intensity={1.25} color="#a8b8ff"/>
  <Box position={[0,-.15,0]} args={[18,.3,18]} color={g.deck}/>{[-7,-5,-3,-1,1,3,5,7].map(x => <Box key={x} position={[x,.03,0]} args={[.08,.03,17.6]} color="#46384c"/>)}
  <mesh position={[0,.03,-1]} rotation={[-Math.PI/2,0,0]}><circleGeometry args={[3.45,40]}/><meshStandardMaterial color={g.water} transparent opacity={.8} metalness={.65} roughness={.2}/></mesh><mesh position={[-.7,.07,-1.2]} rotation={[-Math.PI/2,0,0]}><circleGeometry args={[.65,32]}/><meshBasicMaterial color="#c8d3ff" transparent opacity={.32}/></mesh>
  <mesh position={[-5.7,6,-7.2]}><sphereGeometry args={[1.45,32,32]}/><meshBasicMaterial color={g.moon}/></mesh><pointLight position={[-3,5,-4]} intensity={12} distance={15} color="#aab8ff"/>
  {[[6,-6],[-7,-4],[7,5],[-6,5],[5,7]].map(([x,z],i) => <group key={i} position={[x,0,z]}><mesh position={[0,1.9,0]}><cylinderGeometry args={[.18,.3,3.8,7]}/><meshStandardMaterial color="#151524" roughness={1}/></mesh><mesh position={[0,3.8,0]}><coneGeometry args={[1.8,3.9,8]}/><meshStandardMaterial color={g.tree} roughness={1}/></mesh></group>)}
  <Box position={[0,1.3,-8.2]} args={[10,2.4,.18]} color="#1d1b2a"/><HanokRoof position={[0,2.8,-7.75]} width={10.5} depth={2.8} color="#161827" ridgeColor="#0c0e18"/>
  <PaperDoor position={[0,1.5,8.3]} width={2.2} height={2.1} timber="#44394b" paper="#c9bfd3"/><Lantern position={[3.7,1.7,4.5]} color="#bb9bd5"/>
</group> }
