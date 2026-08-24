import { Box, Pillar } from '../objects/Primitives'
export function HanokCourtyard() { return <group>
  <color attach="background" args={['#6e7680']}/><fog attach="fog" args={['#6e7680', 12, 38]}/><ambientLight intensity={1.5} color="#b9bfd1"/><directionalLight position={[-6,8,4]} intensity={2.2} color="#ffd9af" castShadow/>
  <Box position={[0,-.15,0]} args={[18,.3,18]} color="#86735f"/>
  <Box position={[0,1.4,-8.8]} args={[18,3,.4]} color="#302722"/><Box position={[-8.8,1.4,0]} args={[.4,3,18]} color="#302722"/><Box position={[8.8,1.4,0]} args={[.4,3,18]} color="#302722"/>
  {[-7,-3,3,7].map(x => <Pillar key={x} position={[x,1.2,-7.7]}/>)}
  <Box position={[0,2.7,-7.8]} args={[17, .35, 2]} color="#1d1919"/><Box position={[0,3.1,-7.9]} args={[18,.15,2.3]} color="#51392b"/>
  <Box position={[0,1.4,-8.35]} args={[2.3,2.7,.18]} color="#6b3f2b"/><mesh position={[0,2.45,-8.15]}><sphereGeometry args={[.08,12,12]}/><meshStandardMaterial emissive="#e9a55b" emissiveIntensity={3} color="#e9a55b"/></mesh>
  <Box position={[7,1.4,0]} args={[.18,2.7,2.2]} color="#4a2f2b"/><mesh position={[6.8,2.45,0]}><sphereGeometry args={[.08,12,12]}/><meshStandardMaterial emissive="#d7b2ff" emissiveIntensity={3} color="#d7b2ff"/></mesh>
  <mesh position={[-3,.08,1]} rotation={[-Math.PI/2,0,0]}><circleGeometry args={[1.15,32]}/><meshStandardMaterial color="#4b5b57"/></mesh>
  <pointLight position={[-3,2,1]} intensity={7} distance={6} color="#f5ba70"/><mesh position={[-3,2,1]}><sphereGeometry args={[.15,16,16]}/><meshStandardMaterial emissive="#ffbf73" emissiveIntensity={5} color="#ffbf73"/></mesh>
  </group> }
