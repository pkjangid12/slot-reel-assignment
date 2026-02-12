import { Container } from "pixi.js";
import { Spine } from "@esotericsoftware/spine-pixi-v8";

export class GameSpine {
  public container: Container;

  private spine!: Spine;

  constructor(spine: Spine) {
    this.container = new Container();
    this.spine = spine;

    this.container.addChild(this.spine);

    // Scale + position baseline
    this.spine.scale.set(0.5);
  }

  // -------------------------
  // Animation States
  // -------------------------

 


  public playIdle(): void {
     this.spine.state.setAnimation(
  0,
  "Bounce_Popup/Scatter_1",
  false
);
  }
}
