import { GameCanvas } from './game/GameCanvas'
import { Overlays } from './ui/Overlays'
import { useGameStore } from './store/useGameStore'

export default function App() { const started = useGameStore(s => s.started); const enterWorld = useGameStore(s => s.enterWorld)
  return <main>{started ? <><GameCanvas/><Overlays/></> : <section className="start"><div className="start-orb"/><div className="start-copy"><div className="eyebrow">AN EXPLORABLE MUSIC WORLD</div><h1>DALSORI</h1><p>Joseon echoes after dusk.</p><button onClick={enterWorld}>Enter World</button><small>WASD to move · mouse to look · E to interact · Esc for menu</small></div></section>}</main> }
