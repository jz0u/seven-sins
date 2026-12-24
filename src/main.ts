import Phaser from 'phaser';

// Starts Phaser with an empty screen. Scenes get added here later.
new Phaser.Game({
  type: Phaser.AUTO,
  pixelArt: true, // keeps sprites sharp instead of blurry when scaled
  scale: {
    mode: Phaser.Scale.RESIZE, // fills the window and follows its size
  },
});
