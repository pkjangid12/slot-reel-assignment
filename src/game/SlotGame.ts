import "@esotericsoftware/spine-pixi-v8";
import { Application, Assets, Texture } from "pixi.js";
import { ReelController } from "./ReelController";
import { SpinButton } from "../ui/SpinButton";

// IMPORTANT — register spine loader
import { Spine } from "@esotericsoftware/spine-pixi-v8";

export class SlotGame {
  private app: Application;
  private reelController!: ReelController;

  private spine!: Spine; // store reference

  constructor(app: Application) {
    this.app = app;
    this.init();
  }

  // -------------------------
  // Init
  // -------------------------
  private async init() {
    // -------------------------
    // Load symbol textures
    // -------------------------
    const textures = await this.loadSymbolTextures()  

    // -------------------------
    // Create reels
    // -------------------------
    this.reelController = new ReelController(textures);

    const reelsView = this.reelController.container;
    reelsView.x = 300;
    reelsView.y = 100;

    this.app.stage.addChild(reelsView);

    // -------------------------
    // Load spin button
    // -------------------------
    const spinTexture: Texture = await Assets.load(
      "assets/UI/BUTTONS/SPIN/SPIN Button.png"
    );

    const spinButton = new SpinButton(
      spinTexture,
      () => this.startSpin(spinButton)
    );

    spinButton.container.scale.set(0.2);
    spinButton.container.x = 590;
    spinButton.container.y = 620;

    this.app.stage.addChild(spinButton.container);

    // -------------------------
    // Game loop
    // -------------------------
    this.app.ticker.add((ticker) => {
      this.reelController.update(ticker.deltaTime);
    });
  }

  // -------------------------
  // Spin flow + Spine sync
  // -------------------------
  private startSpin(button: SpinButton) {
    button.setDisabled(true);

    this.reelController.startSpin();

    setTimeout(() => {
      this.reelController.stopSpinSequential();

      setTimeout(() => {
        button.setDisabled(false);
      }, 2000);

    }, 3000);
  }

  // -------------------------
  // Load symbol textures
  // -------------------------
  private async loadSymbolTextures(): Promise<Texture[]> {
    const paths = [
      "assets/symbolPool/10_2.png",
      "assets/symbolPool/A2.png",
      "assets/symbolPool/blue_tile_2.png",
      "assets/symbolPool/Green_tile_2.png",
      "assets/symbolPool/K2.png",
      "assets/symbolPool/purple_tile_2.png",
      "assets/symbolPool/red_tile_2.png",
    ];

    const textures: Texture[] = [];

    for (const path of paths) {
      const texture = await Assets.load(path);
      textures.push(texture);
    }

    return textures;
  }
}
