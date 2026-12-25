import Phaser from 'phaser';
import { ARENA, PLAYER, PLAYER_ART } from '../settings';

// The size of his body, used for the walls and the stand-in box
const FIGURE_WIDTH = 22;
const FIGURE_HEIGHT = 50;

// Asks Phaser to load every frame of every animation. Missing files are skipped.
export function loadPlayerArt(scene: Phaser.Scene) {
  for (const animation in PLAYER_ART.animations) {
    for (const direction of PLAYER_ART.directions) {
      for (let i = 0; i < PLAYER_ART.animations[animation].frames; i++) {
        const number = String(i).padStart(3, '0'); // 0 becomes 000
        const file = `assets/player/${animation}/${direction}/frame_${number}.png`;
        scene.load.image(frameName(animation, direction, i), file);
      }
    }
  }
}

function frameName(animation: string, direction: string, i: number) {
  return `player-${animation}-${direction}-${i}`;
}

export class Player {
  scene: Phaser.Scene;
  sprite: Phaser.GameObjects.Image | Phaser.GameObjects.Rectangle;
  facing: string;
  animation = 'idle';
  animationTime = 0; // seconds since this animation started, which picks the frame
  velocity = new Phaser.Math.Vector2(0, 0); // how fast he is moving, and which way
  target: Phaser.Math.Vector2 | null = null; // where he is going, or null when idle
  sprinting = false;

  constructor(scene: Phaser.Scene, x: number, y: number) {
    this.scene = scene;

    // Start facing the chosen way, or any way that has art
    this.facing = [PLAYER_ART.startFacing, ...PLAYER_ART.directions].find((d) => this.hasArt(d));

    if (this.facing) {
      this.sprite = scene.add.image(x, y, '');
      this.animate(0); // show the first frame
    } else {
      // No art on this computer, so show a plain box instead
      this.sprite = scene.add.rectangle(x, y, FIGURE_WIDTH, FIGURE_HEIGHT, 0xffffff).setOrigin(0.5, 1);
    }
  }

  moveTo(x: number, y: number) {
    this.target = new Phaser.Math.Vector2(keepInsideX(x), keepInsideY(y));
  }

  // Runs every frame. seconds is the time since the last frame.
  update(seconds: number) {
    this.move(seconds);
    this.animate(seconds);
  }

  move(seconds: number) {
    if (!this.target) return;

    const toTarget = new Phaser.Math.Vector2(this.target.x - this.sprite.x, this.target.y - this.sprite.y);
    const distance = toTarget.length();

    // Close enough and slow enough: stop exactly on the spot
    if (distance < 2 && this.velocity.length() < 60) {
      this.sprite.setPosition(this.target.x, this.target.y);
      this.velocity.set(0, 0);
      this.target = null;
      this.sprinting = false;
      return;
    }

    // The fastest he can go and still brake in time to stop on the target
    const brakingSpeed = Math.sqrt(2 * PLAYER.slowdown * distance);
    const topSpeed = this.sprinting ? PLAYER.speed * PLAYER.sprintMultiplier : PLAYER.speed;
    const wantedSpeed = Math.min(topSpeed, brakingSpeed);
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

  animate(seconds: number) {
    if (!(this.sprite instanceof Phaser.GameObjects.Image)) return; // the box has no frames

    // Turn to face the way he is moving. When he is nearly still he keeps his last direction,
    // and so he does if the new direction has no art.
    if (this.velocity.length() > 20) {
      const direction = directionOf(this.velocity);
      if (this.hasArt(direction)) this.facing = direction;
    }

    // Run or sprint while he has somewhere to go, idle when he doesn't
    let wanted = 'idle';
    if (this.target) wanted = this.sprinting ? 'sprint' : 'run';
    // No sprint art for this direction: use the run instead
    if (wanted === 'sprint' && this.framesFor('sprint', this.facing).length === 0) wanted = 'run';

    if (wanted !== this.animation) {
      this.animation = wanted;
      this.animationTime = 0;
    }
    this.animationTime += seconds;

    const frames = this.framesFor(wanted, this.facing);
    if (frames.length > 0) {
      // Step through the frames in a loop
      const step = Math.floor(this.animationTime * PLAYER_ART.animations[wanted].framesPerSecond);
      this.show(wanted, frames[step % frames.length]);
    } else {
      // That animation is missing, so hold the first frame of the other one
      const other = wanted === 'run' ? 'idle' : 'run';
      this.show(other, this.framesFor(other, this.facing)[0]);
    }
  }

  // Swaps the image, keeping his feet on the same spot whatever size the image is
  show(animation: string, frame: string) {
    const image = this.sprite as Phaser.GameObjects.Image;
    image.setTexture(frame);
    image.setOrigin(0.5, PLAYER_ART.animations[animation].feet / image.height);
  }

  // The frames that loaded for one animation and direction
  framesFor(animation: string, direction: string) {
    const names: string[] = [];
    for (let i = 0; i < PLAYER_ART.animations[animation].frames; i++) {
      const name = frameName(animation, direction, i);
      if (this.scene.textures.exists(name)) names.push(name);
    }
    return names;
  }

  hasArt(direction: string) {
    return this.framesFor('idle', direction).length > 0 || this.framesFor('run', direction).length > 0;
  }
}

// Splits the circle into 8 slices of 45 degrees and names the slice he is moving in
function directionOf(velocity: Phaser.Math.Vector2) {
  const degrees = Phaser.Math.RadToDeg(velocity.angle()); // 0 is right, 90 is down
  const slice = Math.round(degrees / 45) % 8;
  return PLAYER_ART.directions[slice];
}

// The arena edges are walls: his whole body stays inside
function keepInsideX(x: number) {
  return Phaser.Math.Clamp(x, FIGURE_WIDTH / 2, ARENA.width - FIGURE_WIDTH / 2);
}

function keepInsideY(y: number) {
  return Phaser.Math.Clamp(y, FIGURE_HEIGHT, ARENA.height);
}
