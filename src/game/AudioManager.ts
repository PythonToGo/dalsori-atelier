class AudioManager {
  private audio = new Audio('/audio/music/courtyard-placeholder.mp3')
  constructor() { this.audio.loop = true }
  play(volume: number) { this.audio.volume = volume; return this.audio.play() }
  stop() { this.audio.pause(); this.audio.currentTime = 0 }
  setVolume(volume: number) { this.audio.volume = volume }
}
export const audioManager = new AudioManager()
