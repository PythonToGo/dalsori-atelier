import { useEffect } from 'react'
import { audioManager } from '../game/AudioManager'
import { useGameStore, type InteractionId } from '../store/useGameStore'

const prompts: Record<InteractionId, string> = { 'atelier-door': 'E — Open Atelier', 'garden-gate': 'E — Enter Moon Garden', 'atelier-return': 'E — Return to Courtyard', 'courtyard-return': 'E — Return to Courtyard', 'turntable': 'E — Play Record', dallae: 'E — Talk' }
export function Overlays() {
  const target = useGameStore(s => s.target); const fading = useGameStore(s => s.fading); const paused = useGameStore(s => s.paused); const dialogue = useGameStore(s => s.dialogue); const location = useGameStore(s => s.location)
  const travel = useGameStore(s => s.travel); const setPaused = useGameStore(s => s.setPaused); const setDialogue = useGameStore(s => s.setDialogue); const playing = useGameStore(s => s.playing); const setPlaying = useGameStore(s => s.setPlaying); const volume = useGameStore(s => s.volume); const setVolume = useGameStore(s => s.setVolume)
  useEffect(() => {
    const key = (event: KeyboardEvent) => {
      if (event.code === 'Escape') { setPaused(!paused); if (!paused) document.exitPointerLock(); return }
      if (event.code !== 'KeyE' || !target || paused || dialogue) return
      if (target === 'atelier-door') travel('atelier', 'atelier-entry'); if (target === 'garden-gate') travel('garden', 'garden-entry'); if (target === 'atelier-return') travel('courtyard', 'courtyard-from-atelier'); if (target === 'courtyard-return') travel('courtyard', 'courtyard-from-garden')
      if (target === 'dallae') { setDialogue(true); document.exitPointerLock() }
      if (target === 'turntable') { if (playing) { audioManager.stop(); setPlaying(false) } else audioManager.play(volume).then(() => setPlaying(true)).catch(() => undefined) }
    }
    window.addEventListener('keydown', key); return () => window.removeEventListener('keydown', key)
  }, [target, paused, dialogue, playing, volume, travel, setPaused, setDialogue, setPlaying])
  const continueWorld = () => { setPaused(false); window.setTimeout(() => document.querySelector('canvas')?.requestPointerLock(), 0) }
  const returnToCourtyard = () => { setPaused(false); travel('courtyard', location === 'atelier' ? 'courtyard-from-atelier' : 'courtyard-from-garden'); window.setTimeout(() => document.querySelector('canvas')?.requestPointerLock(), 620) }
  return <>
    <div className="reticle" aria-hidden>+</div>{target && !paused && !dialogue && <div className="prompt">{prompts[target]}{target === 'turntable' && playing ? ' / Stop Record' : ''}</div>}
    <div className={`fade ${fading ? 'visible' : ''}`}/>
    {dialogue && <div className="dialogue"><p>도하한텐 나 봤다고 하지마셈</p><button onClick={() => setDialogue(false)}>Close</button></div>}
    {paused && <div className="menu"><div className="eyebrow">WORLD MENU</div><h2>DALSORI</h2><button onClick={continueWorld}>Continue</button>{location !== 'courtyard' && <button onClick={returnToCourtyard}>Return to Courtyard</button>}<button disabled>Music</button><button disabled>About</button><button disabled>YouTube</button><label>Sound <input type="range" min="0" max="1" step=".05" value={volume} onChange={e => { const next = Number(e.target.value); setVolume(next); audioManager.setVolume(next) }}/></label></div>}
  </>
}
