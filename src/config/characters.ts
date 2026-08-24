export const DALLAE_BILLBOARD = {
  // Height in world units; width is derived from the source image aspect ratio.
  position: [4, 1.25, -4] as [number, number, number],
  scale: 2.5,
  aspectRatio: 1024 / 1536,
}

export const DOHA_BILLBOARD = {
  // Doha is a fixed standee so his side profile remains naturally composed in the atelier.
  position: [-4.8, 2.05, -4.25] as [number, number, number],
  scale: 4.1,
  rotationY: 0,
  aspectRatio: 1024 / 1536,
}
