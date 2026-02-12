import { Container, Texture } from "pixi.js";
import { Reel } from "./Reel";

export class ReelController {
  public container: Container;

  private reels: Reel[] = [];

  private readonly REEL_COUNT = 5;
  private readonly REEL_SPACING = 120; // horizontal gap

  constructor(textures: Texture[]) {
    this.container = new Container();

    this.createReels(textures);
  }

  // -------------------------
  // Create all reels
  // -------------------------
  private createReels(textures: Texture[]): void {
    for (let i = 0; i < this.REEL_COUNT; i++) {
      const reel = new Reel(textures);

      const reelView = reel.getContainer();

      reelView.x = i * this.REEL_SPACING;

      this.reels.push(reel);
      this.container.addChild(reelView);
    }
  }

  public startSpin(): void {
  for (const reel of this.reels) {
    reel.startSpin(20);
  }
}
public update(delta: number): void {
  for (const reel of this.reels) {
    reel.update(delta);
  }
}

public stopSpinSequential(): void {
  this.reels.forEach((reel, index) => {
    setTimeout(() => {
      reel.stopSpin();
    }, index * 500); // delay per reel
  });
}

}