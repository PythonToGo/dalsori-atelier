import dallaeImage from '../../assets/dalle_billboard.png'
import { DALLAE_BILLBOARD } from '../config/characters'
import { CharacterBillboard } from './CharacterBillboard'

export function DallaeBillboard() {
  return <CharacterBillboard image={dallaeImage} position={DALLAE_BILLBOARD.position} height={DALLAE_BILLBOARD.scale} aspectRatio={DALLAE_BILLBOARD.aspectRatio} followCamera />
}
