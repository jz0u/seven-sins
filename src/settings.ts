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
