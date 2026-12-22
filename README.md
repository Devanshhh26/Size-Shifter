# SIZE MATTERS: CHAOS RUN

A bright, squishy, physics-based 3D endless runner built with **Three.js + TypeScript + Vite**, designed mobile-first for **YouTube Playables**.

## Playable Controls
- **Shrink (Tiny & Light):** Bottom-left `SHRINK` button / `A` / `ArrowLeft`
- **Grow (Giant & Strong):** Bottom-right `GROW` button / `D` / `ArrowRight`
- **Pause:** Top-right Pause button / `P` / `Esc`
- **Instant Restart (Game Over):** `Retry` button / `Space` / `Enter`

## Full Feature Set
- **10 Obstacle Types:** Tiny Tunnel, Giant Wall, Fragile Bridge, Low Ceiling, Moving Crusher, Heavy Push Block, Bouncy Platform, Large Gap, Rotating Hammer, Narrow Platform
- **8 Chaos Events:** Low Gravity, High Gravity, Bounce World, Slippery World, Lava Rising, Giant World, Reverse Gravity, Chaos Rotation
- **Cosmetic Shop (Live 3D Preview):**
  - 5 Character Skins (Bloop, Mochi, Bubbles, Jelly, Trophy)
  - 4 Facial Expressions/Accessories (Classic, Shades, Derpy, Fierce)
  - 4 Cosmetic Trails (Clean, Sparkle, Bubbles, Turbo)
- **Procedural Audio:** Cartoon SFX + toggleable background music loop
- **Local Persistence:** Best score, best distance, coin balance, unlocked & equipped cosmetics, and mute preferences saved in `localStorage`

## Run Locally
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
npm run preview
```

Output is written to `dist/` with relative asset paths (`base: './'`) for iframe/portal hosting.

## Project Structure
- `src/types/game.ts` — Shared types, size specs, physics constants, all 8 chaos events, and shop catalog
- `src/platform/PlayablesBridge.ts` — Isolated YouTube Playables SDK (`ytgame`) integration boundary
- `src/managers/GameManager.ts` — Main loop, state machine (`MENU`, `PLAYING`, `PAUSED`, `GAMEOVER`), shop wiring, and collisions
- `src/managers/PlayerController.ts` — Squishy 3D mascot with skins, shades/headband/derpy faces, upside-down flip, and ragdoll tumble
- `src/managers/SizeController.ts` — Spring-damped resizing, squash-and-stretch impulses, real collision dimensions, and anti-stuck ceiling clamping
- `src/managers/PhysicsManager.ts` — Size-dependent weight/gravity, bounce world multipliers, slippery traction, and reverse gravity
- `src/managers/ObstacleManager.ts` — All 10 obstacle types with readable signs and transparent tunnel pass-through
- `src/managers/WorldGenerator.ts` — Modular procedural endless course generator with sky ceiling, lava ocean, Giant World scaling, and Chaos Rotation
- `src/managers/ChaosEventManager.ts` — All 8 chaos events with warning countdowns and anti-repeat selection
- `src/managers/CoinManager.ts` — Pooled spinning collectible coins
- `src/managers/ParticleManager.ts` — Pooled smash debris, coin sparkles, landing dust, size bursts, and cosmetic trails
- `src/managers/CameraController.ts` — Elevated portrait/landscape-aware chase camera with dynamic size framing and shake
- `src/managers/ScoreManager.ts` — Distance, combo bonuses, and best score tracking
- `src/managers/AudioManager.ts` — Procedural Web Audio API cartoon SFX + toggleable background music loop
- `src/managers/SaveManager.ts` — Safe `localStorage` persistence (including v1 → v2 migration)
- `src/managers/UIManager.ts` — Main menu, live-preview Shop drawer, minimal HUD, chaos banners, pause, and game-over overlays

## Remaining YouTube Playables Integration Steps
When preparing to publish on YouTube Playables:
1. Include the official YouTube Playables SDK script in `index.html`.
2. Wire `src/platform/PlayablesBridge.ts` to `window.ytgame` (`firstFrameReady`, `gameReady`, `onPause`, `onResume`, `onAudioEnabledChange`, `sendScore`).
3. Optional: switch `SaveManager` to `ytgame.game.saveData` / `loadData` for cloud saves.
4. Test inside YouTube's Playables Test Suite for bundle size, portrait/landscape resizing, and audio lifecycle.
