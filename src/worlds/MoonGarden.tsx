import { Box } from '../objects/Primitives'
export function MoonGarden() { return <group>
  <color attach="background" args={['#111326']}/><fog attach="fog" args={['#111326', 8, 34]}/><ambientLight intensity={.65} color="#7d86e8"/><directionalLight position={[-4,8,-5]} intensity={1.8} color="#aeb7ff"/>
  <Box position={[0,-.2,0]} args={[18,.4,18]} color="#202039"/><mesh position={[0,.02,-1]} rotation={[-Math.PI/2,0,0]}><circleGeometry args={[3.2,40]}/><meshStandardMaterial color="#364c80" metalness={.55} roughness={.25}/></mesh>
  <mesh position={[-5,6,-7]}><sphereGeometry args={[1.6,32,32]}/><meshStandardMaterial color="#e3e7ff" emissive="#bbc7ff" emissiveIntensity={1.1}/></mesh><pointLight position={[-3,5,-4]} intensity={17} distance={15} color="#aab8ff"/>
  {[[6,-6],[-7,-5],[7,5],[-6,5]].map(([x,z],i) => <group key={i} position={[x,0,z]}><mesh position={[0,2,0]}><cylinderGeometry args={[.22,.35,4,8]}/><meshStandardMaterial color="#151726"/></mesh><mesh position={[0,4.2,0]}><coneGeometry args={[1.9,4,8]}/><meshStandardMaterial color="#171a31"/></mesh></group>)}
  <Box position={[0,1.4,8.35]} args={[2.4,2.7,.18]} color="#574149"/>
  </group> }
