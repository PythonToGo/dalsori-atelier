export const DALLAE_BILLBOARD = {
  // Height in world units; width is derived from the source image aspect ratio.
  position: [3.85, .48, -4.15] as [number, number, number],
  scale: .92,
  aspectRatio: 1024 / 1536,
}

export const DOHA_BILLBOARD = {
  // Doha is a fixed standee so his side profile remains naturally composed in the atelier.
  position: [-4.55, .92, -4.2] as [number, number, number],
  scale: 1.84,
  rotationY: 0,
  aspectRatio: 1024 / 1536,
}
