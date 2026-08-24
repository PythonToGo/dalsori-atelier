import { type ReactNode } from 'react'
export function Box({ position, args, color = '#35271f', children }: { position: [number, number, number], args: [number, number, number], color?: string, children?: ReactNode }) { return <mesh position={position} castShadow receiveShadow><boxGeometry args={args}/><meshStandardMaterial color={color}/>{children}</mesh> }
export function Pillar({ position }: { position: [number, number, number] }) { return <mesh position={position} castShadow><cylinderGeometry args={[.16,.2,2.4,8]}/><meshStandardMaterial color="#2a211d"/></mesh> }
