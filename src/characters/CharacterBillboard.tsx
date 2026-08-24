import { useEffect } from 'react'
import { Billboard, useTexture } from '@react-three/drei'
import * as THREE from 'three'

type CharacterBillboardProps = {
  image: string
  position: [number, number, number]
  height: number
  aspectRatio: number
  followCamera?: boolean
  rotationY?: number
}

export function CharacterBillboard({ image, position, height, aspectRatio, followCamera = false, rotationY = 0 }: CharacterBillboardProps) {
  const texture = useTexture(image)
  useEffect(() => { texture.colorSpace = THREE.SRGBColorSpace; texture.needsUpdate = true }, [texture])
  const plane = <mesh>
    <planeGeometry args={[height * aspectRatio, height]}/>
    <meshBasicMaterial map={texture} transparent alphaTest={.03} depthWrite={false} toneMapped={false} side={THREE.DoubleSide}/>
  </mesh>

  if (followCamera) return <Billboard position={position} follow lockX lockZ>{plane}</Billboard>
  return <group position={position} rotation={[0, rotationY, 0]}>{plane}</group>
}
