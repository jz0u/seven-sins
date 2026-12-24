# Seven Sins

A single-player pixel art boss rush game, in development.

Built with [Phaser 4](https://phaser.io), TypeScript and [Vite](https://vite.dev).

## Run it

You need [Node.js](https://nodejs.org) 22.12 or newer.

```
npm install
npm run dev
```

Then open the address it prints. Right-click to move, or hold the right button to keep moving towards the mouse.

## Commands

- `npm run dev` runs the game and reloads when you save
- `npm run check` looks for TypeScript mistakes
- `npm run build` makes the finished version in `dist/`
- `npm run preview` runs that finished version

## Artwork

Sprites and sound go in `public/assets/`, which git ignores, so they never reach this repo. Anyone who clones it needs their own copy of that folder. The player sprite is `public/assets/player.png`; without it, a white box stands in.
