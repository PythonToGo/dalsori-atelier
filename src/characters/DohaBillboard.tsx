import dohaImage from '../../assets/doha_billboard.png'
import { DOHA_BILLBOARD } from '../config/characters'
import { CharacterBillboard } from './CharacterBillboard'

export function DohaBillboard() {
  return <CharacterBillboard image={dohaImage} position={DOHA_BILLBOARD.position} height={DOHA_BILLBOARD.scale} aspectRatio={DOHA_BILLBOARD.aspectRatio} rotationY={DOHA_BILLBOARD.rotationY} />
}
