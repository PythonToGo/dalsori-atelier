# DALSORI World — MVP v0.1

A playable first-person greybox prototype for an explorable DALSORI music world: Hanok Courtyard, Doha Atelier, and Moon Garden.

## Run locally

```bash
npm install
npm run dev
```

Build with `npm run build`.

## Controls

- Click the world to capture the mouse.
- `WASD` moves; mouse looks around.
- `E` interacts with the focused object.
- `Esc` opens the menu; Continue returns to play.

## Structure

- `src/worlds/` holds location greyboxes.
- `src/characters/` contains reusable billboard rendering plus the Dallae and Doha placements. Edit `src/config/characters.ts` to tune their positions and scale.
- `src/game/` contains player controls, canvas setup, and the small audio manager.
- `src/ui/` contains in-world overlays.
- `public/audio/` is the replacement point for future approved DALSORI music, and `public/models/` and `public/textures/` are ready for production assets.

## Current limitations

Collision is lightweight room-boundary clamping rather than physics collision. Buildings and turntable are primitive stand-ins. The included local music file is a temporary copied asset and should be reviewed/replaced before release.

## Next milestone

Replace the greybox Hanok Courtyard with the first production GLB environment while retaining the current interaction contracts.
