# Seven Sins

A single-player pixel art boss rush game, in development.

Built with [Phaser 4](https://phaser.io), TypeScript and [Vite](https://vite.dev).

## Run it

You need [Node.js](https://nodejs.org) 22.12 or newer.

```
npm install
npm run dev
```

Then open the address it prints. Right-click to run, or double right-click to sprint. Hold the button to keep moving towards the mouse.

## Commands

- `npm run dev` runs the game and reloads when you save
- `npm run check` looks for TypeScript mistakes
- `npm run build` makes the finished version in `dist/`
- `npm run preview` runs that finished version

## Artwork

Sprites and sound go in `public/assets/`, which git ignores, so they never reach this repo. Anyone who clones it needs their own copy of that folder. The player's frames are `public/assets/player/<animation>/<direction>/frame_000.png` and up. The animations are `idle`, `run` and `sprint`, and the directions are `north`, `north-east`, `east` and so on. If there are none, a white box stands in.
