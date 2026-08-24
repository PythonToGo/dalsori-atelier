import { Box } from './Primitives'

export function PaperDoor({ position, width = 2.1, height = 2.15, timber = '#2e241f', paper = '#d5cdbb' }: { position: [number, number, number], width?: number, height?: number, timber?: string, paper?: string }) {
  const z = position[2] + .015
  return <group position={position}><Box position={[0, 0, 0]} args={[width, height, .08]} color={paper}/><Box position={[-width / 2, 0, .06]} args={[.1, height + .12, .1]} color={timber}/><Box position={[width / 2, 0, .06]} args={[.1, height + .12, .1]} color={timber}/><Box position={[0, height / 2, .06]} args={[width + .1, .1, .1]} color={timber}/><Box position={[0, -height / 2, .06]} args={[width + .1, .1, .1]} color={timber}/>{[-.25, .25].map(x => <Box key={`v${x}`} position={[x * width, 0, .07]} args={[.045, height, .06]} color={timber}/>)}{[-.22, .22].map(y => <Box key={`h${y}`} position={[0, y * height, .07]} args={[width, .045, .06]} color={timber}/>)}</group>
}

export function HanokRoof({ position, width, depth, color, ridgeColor }: { position: [number, number, number], width: number, depth: number, color: string, ridgeColor: string }) {
  const wingDepth = depth / 2 + .35
  return <group position={position}><Box position={[0, .12, -depth / 4]} args={[width, .22, wingDepth]} color={color} rotation={[.24, 0, 0]}/><Box position={[0, .12, depth / 4]} args={[width, .22, wingDepth]} color={color} rotation={[-.24, 0, 0]}/><Box position={[0, .46, 0]} args={[width + .25, .17, .28]} color={ridgeColor}/>{[-width / 2, width / 2].map(x => <Box key={x} position={[x, .02, 0]} args={[.24, .22, depth + .35]} color={ridgeColor} rotation={[0, 0, x < 0 ? -.18 : .18]}/>)}</group>
}

export function Lantern({ position, color = '#f2b56e' }: { position: [number, number, number], color?: string }) { return <group position={position}><mesh><sphereGeometry args={[.14, 12, 10]}/><meshStandardMaterial color={color} emissive={color} emissiveIntensity={2.8}/></mesh><pointLight intensity={4} distance={4} color={color}/></group> }
