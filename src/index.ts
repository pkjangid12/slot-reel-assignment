import "@esotericsoftware/spine-pixi-v8";
import { Application } from "pixi.js";


import { SlotGame } from "./game/SlotGame";

async function start() {
  const app = new Application();

  await app.init({
    width: 1920,
    height: 1080,
    backgroundColor: 0x1099bb,
  });

  document.body.appendChild(app.canvas);

  new SlotGame(app);
}

start();




