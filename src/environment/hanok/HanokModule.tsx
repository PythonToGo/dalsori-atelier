import { Clone, useGLTF } from '@react-three/drei'
import type { ThreeElements } from '@react-three/fiber'

export const HANOK_ARCHITECTURE_PATH = '/models/hanok/architecture/'

export type HanokModuleName = 'hanok_column_A' | 'hanok_beam_A' | 'hanok_floor_2x2' | 'hanok_wall_plaster_A' | 'hanok_steps_A' | 'hanok_window_lattice_A' | 'hanok_door_A' | 'hanok_roof_straight_A' | 'hanok_roof_ridge_A'
export type HanokGroupProps = ThreeElements['group']
const modulePath: Record<HanokModuleName, string> = {
  hanok_column_A: `${HANOK_ARCHITECTURE_PATH}hanok_column_A.glb`, hanok_beam_A: `${HANOK_ARCHITECTURE_PATH}hanok_beam_A.glb`, hanok_floor_2x2: `${HANOK_ARCHITECTURE_PATH}hanok_floor_2x2.glb`, hanok_wall_plaster_A: `${HANOK_ARCHITECTURE_PATH}hanok_wall_plaster_A.glb`, hanok_steps_A: `${HANOK_ARCHITECTURE_PATH}hanok_steps_A.glb`,
  hanok_window_lattice_A: '/models/hanok/windows/hanok_window_lattice_A.glb', hanok_door_A: '/models/hanok/doors/hanok_door_A.glb',
  hanok_roof_straight_A: '/models/hanok/roof/hanok_roof_straight_A.glb', hanok_roof_ridge_A: '/models/hanok/roof/hanok_roof_ridge_A.glb',
}

export function HanokModule({ moduleName, ...props }: HanokGroupProps & { moduleName: HanokModuleName }) {
  const { scene } = useGLTF(modulePath[moduleName])
  return <group {...props}><Clone object={scene} /></group>
}

const coreModules: HanokModuleName[] = ['hanok_column_A', 'hanok_beam_A', 'hanok_floor_2x2', 'hanok_wall_plaster_A', 'hanok_steps_A']
coreModules.forEach(name => useGLTF.preload(modulePath[name]))
