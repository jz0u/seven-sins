import Phaser from 'phaser';
import { ARENA, PLAYER } from '../settings';

// Where the figure sits inside player.png, so his feet land on the clicked spot
const CANVAS = 128;
const FEET_Y = 89;
const FIGURE_WIDTH = 22;
const FIGURE_HEIGHT = 50;

export class Player {
  sprite: Phaser.GameObjects.Image | Phaser.GameObjects.Rectangle;
  velocity = new Phaser.Math.Vector2(0, 0); // how fast he is moving, and which way
  target: Phaser.Math.Vector2 | null = null; // where he is going, or null when idle

  constructor(scene: Phaser.Scene, x: number, y: number) {
    if (scene.textures.exists('player')) {
      this.sprite = scene.add.image(x, y, 'player').setOrigin(0.5, FEET_Y / CANVAS);
    } else {
      // No player.png on this computer, so show a plain box instead
      this.sprite = scene.add.rectangle(x, y, FIGURE_WIDTH, FIGURE_HEIGHT, 0xffffff).setOrigin(0.5, 1);
    }
  }

  moveTo(x: number, y: number) {
    this.target = new Phaser.Math.Vector2(keepInsideX(x), keepInsideY(y));
  }

  // Runs every frame. seconds is the time since the last frame.
  update(seconds: number) {
    if (!this.target) return;

    const toTarget = new Phaser.Math.Vector2(this.target.x - this.sprite.x, this.target.y - this.sprite.y);
    const distance = toTarget.length();

    // Close enough and slow enough: stop exactly on the spot
    if (distance < 2 && this.velocity.length() < 60) {
      this.sprite.setPosition(this.target.x, this.target.y);
      this.velocity.set(0, 0);
      this.target = null;
      return;
    }

    // The fastest he can go and still brake in time to stop on the target
    const brakingSpeed = Math.sqrt(2 * PLAYER.slowdown * distance);
    const wantedSpeed = Math.min(PLAYER.speed, brakingSpeed);
    const wantedVelocity = toTarget.setLength(wantedSpeed);

    // Shift the current velocity towards the wanted one a little each frame.
    // This is where the weight comes from: he can't change speed or direction instantly.
    const slowing = wantedSpeed < this.velocity.length();
    const maxChange = (slowing ? PLAYER.slowdown : PLAYER.acceleration) * seconds;
    const change = wantedVelocity.subtract(this.velocity).limit(maxChange);
    this.velocity.add(change);

    this.sprite.x = keepInsideX(this.sprite.x + this.velocity.x * seconds);
    this.sprite.y = keepInsideY(this.sprite.y + this.velocity.y * seconds);
  }
}

// The arena edges are walls: his whole body stays inside
function keepInsideX(x: number) {
  return Phaser.Math.Clamp(x, FIGURE_WIDTH / 2, ARENA.width - FIGURE_WIDTH / 2);
}

function keepInsideY(y: number) {
  return Phaser.Math.Clamp(y, FIGURE_HEIGHT, ARENA.height);
}
