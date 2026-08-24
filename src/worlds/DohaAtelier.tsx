import { Box } from '../objects/Primitives'
import { DallaeBillboard } from '../characters/DallaeBillboard'
import { DohaBillboard } from '../characters/DohaBillboard'
export function DohaAtelier() { return <group>
  <color attach="background" args={['#241b1a']}/><fog attach="fog" args={['#241b1a', 10, 25]}/><ambientLight intensity={.45} color="#e5a261"/><pointLight position={[0,3,0]} intensity={22} distance={10} color="#e7a65f"/><pointLight position={[4,2,-3]} intensity={10} distance={5} color="#d0703a"/>
  <Box position={[0,-.15,0]} args={[18,.3,18]} color="#49372c"/><Box position={[0,2,-8.5]} args={[18,4,.3]} color="#2b211d"/><Box position={[-8.5,2,0]} args={[.3,4,18]} color="#2b211d"/><Box position={[8.5,2,0]} args={[.3,4,18]} color="#2b211d"/>
  <Box position={[0,1,-2]} args={[3,.25,1.5]} color="#5b3827"/><Box position={[0,1.32,-2]} args={[1.2,.18,1.05]} color="#171416"/><mesh position={[0,1.44,-2]} rotation={[-Math.PI/2,0,0]}><cylinderGeometry args={[.43,.43,.05,32]}/><meshStandardMaterial color="#151218"/></mesh><mesh position={[0,1.48,-2]} rotation={[-Math.PI/2,0,0]}><cylinderGeometry args={[.12,.12,.06,24]}/><meshStandardMaterial color="#c9a76e"/></mesh>
  <Box position={[-5,1.3,-5]} args={[2,2.6,.5]} color="#3a2b25"/><Box position={[5,1.3,-5]} args={[2,2.6,.5]} color="#3a2b25"/>
  {[-4,-3,-2,2,3,4].map(x => <mesh key={x} position={[x,.4,-4.7]} rotation={[-Math.PI/2,0,0]}><cylinderGeometry args={[.25,.25,.04,24]}/><meshStandardMaterial color="#221821"/></mesh>)}
  <Box position={[0,1.4,8.35]} args={[2.4,2.7,.18]} color="#6b3f2b"/>
  <DohaBillboard/><DallaeBillboard/>
  </group> }
