import type { HanokGroupProps } from './HanokModule'
import { HanokModule } from './HanokModule'

// The GLB root is the authored hinge pivot; supplied rotation intentionally tests that pivot directly.
export const HanokDoor = (props: HanokGroupProps) => <HanokModule moduleName="hanok_door_A" {...props}/>
