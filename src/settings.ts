// The numbers that shape the game. Change one, save, and the browser reloads.
// Distances are in pixels, speeds in pixels per second.

export const ARENA = {
  width: 5760, // 3 screens of 1920
  height: 3240, // 3 screens of 1080
};

export const PLAYER = {
  speed: 120, // top speed
  acceleration: 500, // speed gained each second. Lower feels heavier
  slowdown: 650, // speed lost each second when stopping. Lower slides further
};

// The player's art: public/assets/player/<animation>/<direction>/frame_000.png and up
export const PLAYER_ART = {
  // frames is how many images each direction has. Higher framesPerSecond plays faster.
  // feet is how many pixels down the image his feet are. The images can be different
  // sizes, so each animation has its own.
  animations: {
    idle: { frames: 8, framesPerSecond: 8, feet: 89 },
    run: { frames: 8, framesPerSecond: 10, feet: 62 },
    sprint: { frames: 8, framesPerSecond: 12, feet: 62 }, // loaded, but nothing plays it yet
  },
  // Folder names, going clockwise from facing right. Keep them in this order.
  directions: ['east', 'south-east', 'south', 'south-west', 'west', 'north-west', 'north', 'north-east'],
  startFacing: 'south',
};
