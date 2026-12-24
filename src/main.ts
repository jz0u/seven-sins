import Phaser from 'phaser';
import { Arena } from './scenes/Arena';

// Starts Phaser and opens the arena
new Phaser.Game({
  type: Phaser.AUTO,
  pixelArt: true, // keeps sprites sharp instead of blurry when scaled
  scale: {
    mode: Phaser.Scale.RESIZE, // fills the window and follows its size
  },
  scene: [Arena],
});
