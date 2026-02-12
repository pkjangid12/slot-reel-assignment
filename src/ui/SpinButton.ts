import { Container, Sprite, Texture } from "pixi.js";

export class SpinButton {
  public container: Container;

  private sprite: Sprite;
  private isDisabled = false;
  private onClick: () => void;

  constructor(texture: Texture, onClick: () => void) {
    this.container = new Container();
    this.onClick = onClick;

    this.sprite = new Sprite(texture);

    // Center anchor for easier positioning
    this.sprite.anchor.set(0.5);

    this.container.addChild(this.sprite);

    // Interactivity
    this.container.eventMode = "static";
    this.container.cursor = "pointer";

    this.container.on("pointerdown", () => {
      if (!this.isDisabled) {
        this.onClick();
      }
    });
  }

  // -------------------------
  // Enable / Disable
  // -------------------------
  public setDisabled(state: boolean) {
    this.isDisabled = state;

    this.container.alpha = state ? 0.5 : 1;
    this.container.cursor = state ? "default" : "pointer";
  }
}
