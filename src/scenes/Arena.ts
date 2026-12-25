import Phaser from 'phaser';
import { ARENA, DOUBLE_CLICK } from '../settings';
import { Player, loadPlayerArt } from '../entities/Player';

export class Arena extends Phaser.Scene {
  player: Player;
  lastClick = { time: -Infinity, x: 0, y: 0 }; // the previous right-click

  constructor() {
    super('Arena');
  }

  // Phaser runs preload first, then create once, then update every frame

  preload() {
    loadPlayerArt(this);
  }

  create() {
    // Temporary floor. Without lines on it you couldn't see him move.
    this.add
      .grid(0, 0, ARENA.width, ARENA.height, 120, 120, 0x1c1c1c, 1, 0x333333, 1)
      .setOrigin(0, 0);

    this.player = new Player(this, ARENA.width / 2, ARENA.height / 2);

    // The camera follows him but never shows anything outside the arena
    this.cameras.main.setBounds(0, 0, ARENA.width, ARENA.height);
    this.cameras.main.startFollow(this.player.sprite, true);

    // Right-click is for moving, so turn off the browser's right-click menu
    this.input.mouse.disableContextMenu();
    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => this.onClick(pointer));
  }

  update(time: number, delta: number) {
    // Holding the button keeps him following the mouse
    this.moveToMouse(this.input.activePointer);
    this.player.update(delta / 1000); // delta is in milliseconds
  }

  // Right-click runs. A second one soon after, in about the same place, sprints.
  onClick(pointer: Phaser.Input.Pointer) {
    if (!pointer.rightButtonDown()) return;

    const now = performance.now(); // milliseconds since the page opened
    const wait = now - this.lastClick.time;
    const gap = Phaser.Math.Distance.Between(pointer.x, pointer.y, this.lastClick.x, this.lastClick.y);
    this.lastClick = { time: now, x: pointer.x, y: pointer.y };

    this.player.sprinting = wait <= DOUBLE_CLICK.time && gap <= DOUBLE_CLICK.distance;
    this.moveToMouse(pointer);
  }

  moveToMouse(pointer: Phaser.Input.Pointer) {
    if (!pointer.rightButtonDown()) return;

    // The mouse position is on the screen. This turns it into a position in the arena.
    const spot = this.cameras.main.getWorldPoint(pointer.x, pointer.y);
    this.player.moveTo(spot.x, spot.y);
  }
}
