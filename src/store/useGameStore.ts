import { create } from 'zustand'

export type LocationId = 'courtyard' | 'atelier' | 'garden'
export type SpawnId = 'courtyard-start' | 'atelier-entry' | 'garden-entry' | 'courtyard-from-atelier' | 'courtyard-from-garden'
export type InteractionId = 'atelier-door' | 'garden-gate' | 'atelier-return' | 'courtyard-return' | 'turntable' | 'dallae'

type GameState = {
  started: boolean; location: LocationId; spawn: SpawnId; fading: boolean; target: InteractionId | null
  paused: boolean; dialogue: boolean; playing: boolean; volume: number
  enterWorld: () => void; setTarget: (target: InteractionId | null) => void
  setPaused: (paused: boolean) => void; setDialogue: (dialogue: boolean) => void
  setPlaying: (playing: boolean) => void; setVolume: (volume: number) => void
  travel: (location: LocationId, spawn: SpawnId) => void
}

export const useGameStore = create<GameState>((set) => ({
  started: false, location: 'courtyard', spawn: 'courtyard-start', fading: false, target: null, paused: false, dialogue: false, playing: false, volume: .55,
  enterWorld: () => set({ started: true }), setTarget: (target) => set({ target }), setPaused: (paused) => set({ paused }),
  setDialogue: (dialogue) => set({ dialogue }), setPlaying: (playing) => set({ playing }), setVolume: (volume) => set({ volume }),
  travel: (location, spawn) => { set({ fading: true, target: null }); window.setTimeout(() => set({ location, spawn }), 280); window.setTimeout(() => set({ fading: false }), 560) },
}))
