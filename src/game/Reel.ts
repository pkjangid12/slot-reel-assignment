// import { Container, Sprite, Texture, Graphics  } from "pixi.js";

// export class Reel {
//   public container: Container;

//   private viewport: Container;
//   private strip: Container;
//   private maskGraphic!: Graphics;

//   private textures: Texture[];
//   private symbols: Sprite[] = [];

//   private readonly VISIBLE_ROWS = 3;
//   private readonly BUFFER_ROWS = 2;

//   private readonly SYMBOL_WIDTH = 100;
//   private readonly SYMBOL_HEIGHT = 150;

//   private speed = 0;
//   private isSpinning = false;
//   private isStopping = false;

//   private deceleration = 0.98;
//   private minSpeed = 0.5;

//  constructor(textures: Texture[]) {
//   this.container = new Container();
//   this.viewport = new Container();
//   this.strip = new Container();

//   this.textures = textures;

//   this.createSymbols();

 
//   this.strip.position.set(0, 0);
//   this.viewport.position.set(0, 0);



//   this.viewport.addChild(this.strip);
//   this.container.addChild(this.viewport);

//   this.createMask();
// }


//   // -------------------------
//   // Symbols
//   // -------------------------
//   private createSymbols(): void {
//     const total = this.VISIBLE_ROWS + this.BUFFER_ROWS;

//     for (let i = 0; i < total; i++) {
//       const sprite = new Sprite(this.getRandomTexture());

//       sprite.width = this.SYMBOL_WIDTH;
//       sprite.height = this.SYMBOL_HEIGHT;
//       sprite.y = i * this.SYMBOL_HEIGHT;

//       this.symbols.push(sprite);
//       this.strip.addChild(sprite);
//     }
//   }

//   // -------------------------
//   // Mask (FINAL FIX)
//   // -------------------------
// private createMask(): void {
//   const height = this.VISIBLE_ROWS * this.SYMBOL_HEIGHT;

//   this.maskGraphic = new Graphics()
//     .rect(0, 0, this.SYMBOL_WIDTH, height)
//     .fill(0xffffff);

//   // Align mask to viewport origin
//   this.maskGraphic.position.set(0, 0);

//   // Add inside viewport
//   this.viewport.addChild(this.maskGraphic);

//   // Apply mask
//   this.viewport.mask = this.maskGraphic;
// }




//   // -------------------------
//   // Spin Control
//   // -------------------------
//   public startSpin(speed = 20): void {
//     this.speed = speed;
//     this.isSpinning = true;
//     this.isStopping = false;
//   }

//   public stopSpin(): void {
//     this.isStopping = true;
//   }

//   // -------------------------
//   // Update Loop
//   // -------------------------
//   public update(delta: number): void {
//     if (!this.isSpinning) return;

//     const reelHeight = this.getReelHeight();

//     if (this.isStopping) {
//       this.speed *= this.deceleration;

//       let minY = Infinity;
//       for (const s of this.symbols) {
//         if (s.y < minY) minY = s.y;
//       }

//       const remainder = minY % this.SYMBOL_HEIGHT;

//       if (this.speed <= this.minSpeed && remainder < this.speed) {
//         this.speed = 0;
//         this.isSpinning = false;
//         this.isStopping = false;

//         this.alignToGrid();
//         return;
//       }
//     }

//     for (const s of this.symbols) {
//       s.y += this.speed * delta;

//       if (s.y >= reelHeight) {
//         s.y -= reelHeight;
//         s.texture = this.getRandomTexture();
//       }

//       s.y = Math.round(s.y);
//     }
//   }

//   // -------------------------
//   // Alignment
//   // -------------------------
//   private alignToGrid(): void {
//     const reelHeight = this.getReelHeight();

//     let minY = Infinity;
//     for (const s of this.symbols) {
//       if (s.y < minY) minY = s.y;
//     }

//     const remainder = minY % this.SYMBOL_HEIGHT;

//     for (const s of this.symbols) {
//       s.y -= remainder;

//       if (s.y < 0) s.y += reelHeight;

//       s.y = Math.round(s.y);
//     }
//   }

//   // -------------------------
//   // Helpers
//   // -------------------------
//   private getRandomTexture(): Texture {
//     return this.textures[
//       Math.floor(Math.random() * this.textures.length)
//     ];
//   }

//   private getReelHeight(): number {
//     return (this.VISIBLE_ROWS + this.BUFFER_ROWS) * this.SYMBOL_HEIGHT;
//   }

//   public getContainer(): Container {
//     return this.container;
//   }
// }






// import { Container, Sprite, Texture, Graphics } from "pixi.js";

// export class Reel {
//   public container: Container;

//   private viewport: Container;
//   private strip: Container;
//   private maskGraphic!: Graphics;

//   private textures: Texture[];
//   private symbols: Sprite[] = [];

//   private readonly VISIBLE_ROWS = 3;
//   private readonly BUFFER_ROWS = 2;
//   // private readonly BUFFER_ROWS = 3;


//   private readonly SYMBOL_WIDTH = 100;
//   private readonly SYMBOL_HEIGHT = 150;

//   private speed = 0;
//   private isSpinning = false;
//   private isStopping = false;

//   private deceleration = 0.98;
//   private minSpeed = 0.5;

//   constructor(textures: Texture[]) {
//     this.container = new Container();
//     this.viewport = new Container();
//     this.strip = new Container();

//     this.textures = textures;

//     this.createSymbols();

//     this.strip.position.set(0, -2);
//     this.viewport.position.set(0, 0);

//     this.viewport.addChild(this.strip);
//     this.container.addChild(this.viewport);

//     this.createMask();
//   }

//   // -------------------------
//   // Symbols (FIXED - proper initial positioning)
//   // -------------------------
//   private createSymbols(): void {
//   const total = this.VISIBLE_ROWS + this.BUFFER_ROWS;

//   for (let i = 0; i < total; i++) {
//     const sprite = new Sprite(this.getRandomTexture());

//     // Proper scaling (NOT width/height)
//     const scaleX = this.SYMBOL_WIDTH / sprite.texture.width;
//     const scaleY = this.SYMBOL_HEIGHT / sprite.texture.height;
//     const scale = Math.min(scaleX, scaleY);

//     sprite.scale.set(scale);

//     // Center horizontally
//     sprite.x = (this.SYMBOL_WIDTH - sprite.width) / 2;

//     sprite.y = i * this.SYMBOL_HEIGHT;

//     this.symbols.push(sprite);
//     this.strip.addChild(sprite);
//   }
// }


//   // -------------------------
//   // Mask (FIXED - shows complete symbols)
//   // -------------------------
//  private createMask(): void {
//   const height =
//     this.VISIBLE_ROWS * this.SYMBOL_HEIGHT + 1; // safety padding

//   this.maskGraphic = new Graphics()
//     .rect(0, 0, this.SYMBOL_WIDTH, height)
//     .fill(0xffffff);

//   this.maskGraphic.position.set(0, 0);

//   this.viewport.addChild(this.maskGraphic);
//   this.viewport.mask = this.maskGraphic;
// }


//   // -------------------------
//   // Spin Control
//   // -------------------------
//   public startSpin(speed = 20): void {
//     this.speed = speed;
//     this.isSpinning = true;
//     this.isStopping = false;
//   }

//   public stopSpin(): void {
//     this.isStopping = true;
//   }

//   // -------------------------
//   // Update Loop (FIXED)
//   // -------------------------
//   public update(delta: number): void {
//     if (!this.isSpinning) return;

//     const reelHeight = this.getReelHeight();

//     if (this.isStopping) {
//       this.speed *= this.deceleration;

//       // Check if we're close to aligned position
//       const topSymbolY = this.getTopSymbolY();
//       const distanceToAlign = topSymbolY % this.SYMBOL_HEIGHT;

//       // Stop when speed is low AND we're close to grid alignment
//       if (this.speed <= this.minSpeed && distanceToAlign < this.speed) {
//         this.speed = 0;
//         this.isSpinning = false;
//         this.isStopping = false;
//         this.alignToGrid();
//         return;
//       }
//     }

//     // Move symbols
//     for (const s of this.symbols) {
//       s.y += this.speed * delta;

//       // Wrap around
//       if (s.y >= reelHeight) {
//         s.y -= reelHeight;
//         s.texture = this.getRandomTexture();
//       }
//     }
//   }

//   // -------------------------
//   // Alignment (FIXED - ensures top symbol at y=0)
//   // -------------------------
//   private alignToGrid(): void {
//     const reelHeight = this.getReelHeight();
    
//     // Find topmost visible symbol (smallest positive y)
//     let topY = Infinity;
//     for (const s of this.symbols) {
//       if (s.y >= 0 && s.y < topY) {
//         topY = s.y;
//       }
//     }
    
//     // If no positive y found, find the largest negative (closest to 0)
//     if (topY === Infinity) {
//       topY = -Infinity;
//       for (const s of this.symbols) {
//         if (s.y < 0 && s.y > topY) {
//           topY = s.y;
//         }
//       }
//     }
    
//     // Calculate offset to snap top symbol to nearest grid line (0, 150, 300, etc.)
//     const offset = topY % this.SYMBOL_HEIGHT;
    
//     // Apply correction to all symbols
//     for (const s of this.symbols) {
//       s.y -= offset;
      
//       // Wrap around if needed
//       if (s.y < 0) {
//         s.y += reelHeight;
//       }
//       if (s.y >= reelHeight) {
//         s.y -= reelHeight;
//       }
//     }
//   }

//   // -------------------------
//   // Helpers
//   // -------------------------
//   private getTopSymbolY(): number {
//     let minY = Infinity;
//     for (const s of this.symbols) {
//       if (s.y < minY) minY = s.y;
//     }
//     return minY;
//   }

//   private getRandomTexture(): Texture {
//     return this.textures[Math.floor(Math.random() * this.textures.length)];
//   }

//   private getReelHeight(): number {
//     return (this.VISIBLE_ROWS + this.BUFFER_ROWS) * this.SYMBOL_HEIGHT;
//   }

//   public getContainer(): Container {
//     return this.container;
//   }
// }


import { Container, Sprite, Texture, Graphics } from "pixi.js";

export class Reel {
  public container: Container;
  private reelContainer: Container;
  private maskGraphic!: Graphics;

  private textures: Texture[];
  private symbols: Sprite[] = [];

  private readonly VISIBLE_ROWS = 3;
  private readonly BUFFER_ROWS = 2;

  private readonly SYMBOL_WIDTH = 100;
  private readonly SYMBOL_HEIGHT = 150;

  private speed: number = 0;
  private isSpinning: boolean = false;
  private isStopping: boolean = false;
  private deceleration: number = 0.98;
  private minSpeed: number = 0.5;

  constructor(textures: Texture[]) {
    this.container = new Container();
    this.reelContainer = new Container();

    this.textures = textures;

    this.createSymbols();
    this.createMask();
  }

  private createSymbols(): void {
    const total = this.VISIBLE_ROWS + this.BUFFER_ROWS;

    for (let i = 0; i < total; i++) {
      const texture = this.getRandomTexture();
      const sprite = new Sprite(texture);

      sprite.width = this.SYMBOL_WIDTH;
      sprite.height = this.SYMBOL_HEIGHT;
      sprite.x = 0; // Align to left of reel container
      sprite.y = i * this.SYMBOL_HEIGHT;

      this.symbols.push(sprite);
      this.reelContainer.addChild(sprite);
    }

    // Start with buffer symbols above the visible area
    this.reelContainer.y = -this.BUFFER_ROWS * this.SYMBOL_HEIGHT;
  }

  private getRandomTexture(): Texture {
    const index = Math.floor(Math.random() * this.textures.length);
    return this.textures[index];
  }

  private createMask(): void {
    const maskHeight = this.VISIBLE_ROWS * this.SYMBOL_HEIGHT;

    this.maskGraphic = new Graphics()
      .rect(0, 0, this.SYMBOL_WIDTH, maskHeight)
      .fill(0xffffff);

    this.container.addChild(this.maskGraphic);
    this.container.addChild(this.reelContainer);

    this.reelContainer.mask = this.maskGraphic;
  }

  public startSpin(speed: number = 20): void {
    this.speed = speed;
    this.isSpinning = true;
    this.isStopping = false;
  }

  public getContainer(): Container {
    return this.container;
  }

  private getReelHeight(): number {
    return (this.VISIBLE_ROWS + this.BUFFER_ROWS) * this.SYMBOL_HEIGHT;
  }

  public update(delta: number): void {
    if (!this.isSpinning) return;

    const reelHeight = this.getReelHeight();

    if (this.isStopping) {
      this.speed *= this.deceleration;

      if (this.speed <= this.minSpeed) {
        let minY = Infinity;
        for (const symbol of this.symbols) {
          if (symbol.y < minY) {
            minY = symbol.y;
          }
        }

        const remainder = minY % this.SYMBOL_HEIGHT;
        
        if (remainder < this.speed || remainder > this.SYMBOL_HEIGHT - this.speed) {
          this.speed = 0;
          this.isSpinning = false;
          this.isStopping = false;
          this.alignToGrid();
          return;
        }
      }
    }

    for (const symbol of this.symbols) {
      symbol.y += this.speed * delta;

      if (symbol.y >= reelHeight) {
        symbol.y -= reelHeight;
        
        if (!this.isStopping) {
          symbol.texture = this.getRandomTexture();
        }
      }
    }
  }

  private alignToGrid(): void {
    const reelHeight = this.getReelHeight();

    for (const symbol of this.symbols) {
      symbol.y = ((symbol.y % reelHeight) + reelHeight) % reelHeight;
    }

    let minY = Infinity;
    for (const symbol of this.symbols) {
      if (symbol.y < minY) {
        minY = symbol.y;
      }
    }

    const remainder = minY % this.SYMBOL_HEIGHT;
    const adjustment = remainder;

    for (const symbol of this.symbols) {
      symbol.y -= adjustment;
      
      if (symbol.y < 0) {
        symbol.y += reelHeight;
      }
      
      symbol.y = Math.round(symbol.y);
    }
  }

  public stopSpin(): void {
    if (!this.isSpinning) return;
    this.isStopping = true;
  }

  public getIsSpinning(): boolean {
    return this.isSpinning;
  }

  public getVisibleSymbols(): Sprite[] {
    const visible: Sprite[] = [];
    const maxVisibleY = this.VISIBLE_ROWS * this.SYMBOL_HEIGHT;

    for (const symbol of this.symbols) {
      if (symbol.y >= 0 && symbol.y < maxVisibleY) {
        visible.push(symbol);
      }
    }

    visible.sort((a, b) => a.y - b.y);
    return visible.slice(0, this.VISIBLE_ROWS);
  }
}






// import { Container, Sprite, Texture, Graphics } from "pixi.js";

// export class Reel {
//  public container: Container;     // root
//   private reelContainer: Container; // moving symbols
//   private maskGraphic!: Graphics;

//   private viewport: Container;      // masked window

//   private textures: Texture[];
//   private symbols: Sprite[] = [];

//   private readonly VISIBLE_ROWS = 3;
//   private readonly BUFFER_ROWS = 2;

//   private readonly SYMBOL_WIDTH = 100;
//   private readonly SYMBOL_HEIGHT = 150;

//   private speed: number = 0;
//   private isSpinning: boolean = false;

//   private isStopping: boolean = false;
//   private deceleration: number = 0.98; // friction
//   private minSpeed: number = 0.5;

//   private stopOffset: number = 0;




//   constructor(textures: Texture[]) {
//   this.container = new Container();
//   this.viewport = new Container();
//   this.reelContainer = new Container();

//   this.textures = textures;

//   this.createSymbols();
//   this.createMask();

//   // Scene graph assembly
//   this.viewport.addChild(this.reelContainer);
//   this.container.addChild(this.viewport);
// }


//   // -------------------------
//   // Create symbol pool
//   // -------------------------
//   private createSymbols(): void {
//     const total = this.VISIBLE_ROWS + this.BUFFER_ROWS;

//     for (let i = 0; i < total; i++) {
//       const texture = this.getRandomTexture();

//       const sprite = new Sprite(texture);

//       // this.normalizeSymbolSize(sprite);
//       sprite.width = this.SYMBOL_WIDTH;
//       sprite.height = this.SYMBOL_HEIGHT;


//       sprite.y = i * this.SYMBOL_HEIGHT;

//       this.symbols.push(sprite);
//       this.reelContainer.addChild(sprite);

//     }
//   }

//   // -------------------------
//   // Random texture selection
//   // -------------------------
//   private getRandomTexture(): Texture {
//     const index = Math.floor(Math.random() * this.textures.length);
//     return this.textures[index];
//   }

//   // -------------------------
//   // Normalize symbol scale
//   // -------------------------
//   private normalizeSymbolSize(sprite: Sprite): void {
//     const scaleX = this.SYMBOL_WIDTH / sprite.width;
//     const scaleY = this.SYMBOL_HEIGHT / sprite.height;

//     const scale = Math.min(scaleX, scaleY);

//     sprite.scale.set(scale);

//     // Center inside cell
//     sprite.x = (this.SYMBOL_WIDTH - sprite.width) / 2;
//   }

//   // -------------------------
//   // Public getter
//   // -------------------------
 

// // private createMask(): void {
// //   const maskHeight = this.VISIBLE_ROWS * this.SYMBOL_HEIGHT;

// //   this.maskGraphic = new Graphics()
// //     .rect(0, 0, this.SYMBOL_WIDTH, maskHeight)
// //     .fill(0xffffff);

// //   // IMPORTANT — add mask BEFORE reelContainer
// //   this.container.addChild(this.maskGraphic);
// //   this.container.addChild(this.reelContainer);

// //   // Apply mask
// //   this.reelContainer.mask = this.maskGraphic;
// // }

// private createMask(): void {
//   const maskHeight = this.VISIBLE_ROWS * this.SYMBOL_HEIGHT;

//   this.maskGraphic = new Graphics()
//     .rect(0, 0, this.SYMBOL_WIDTH, maskHeight)
//     .fill(0xffffff);

//   this.container.addChild(this.maskGraphic);

//   // Apply mask to viewport
//   this.viewport.mask = this.maskGraphic;
// }



// public startSpin(speed: number = 20): void {
//   this.speed = speed;
//   this.isSpinning = true;
// }


//   public getContainer(): Container {
//     return this.container;
//   }

//   private getReelHeight(): number {
//   return (this.VISIBLE_ROWS + this.BUFFER_ROWS) * this.SYMBOL_HEIGHT;

// }


// // public update(delta: number): void {
// //   if (!this.isSpinning) return;

// //   const reelHeight = this.getReelHeight();

// //   // Apply deceleration if stopping
// //   if (this.isStopping) {
// //     this.speed *= this.deceleration;

// //     if (this.speed <= this.minSpeed) {
// //       this.speed = 0;
// //       this.isSpinning = false;
// //       this.isStopping = false;

// //       this.alignToGrid();
// //       return;
// //     }
// //   }

// //   // Move symbols
// //   for (const symbol of this.symbols) {
// //     symbol.y += this.speed * delta;

// //     if (symbol.y >= reelHeight) {
// //       symbol.y -= reelHeight;
// //       symbol.texture = this.getRandomTexture();
// //     }

// //     symbol.y = Math.round(symbol.y);
// //   }
// // }

// public update(delta: number): void {
//   if (!this.isSpinning) return;

//   const reelHeight = this.getReelHeight();

//   // Apply deceleration
//   if (this.isStopping) {
//     this.speed *= this.deceleration;

//     // Find top-most symbol
//     let minY = Infinity;

//     for (const symbol of this.symbols) {
//       if (symbol.y < minY) {
//         minY = symbol.y;
//       }
//     }

//     const remainder = minY % this.SYMBOL_HEIGHT;

//     // Stop only when slow + aligned
//     if (this.speed <= this.minSpeed && remainder < this.speed) {
//       this.speed = 0;
//       this.isSpinning = false;
//       this.isStopping = false;

//       this.alignToGrid();
//       return;
//     }
//   }

//   // Move symbols
//   for (const symbol of this.symbols) {
//     symbol.y += this.speed * delta;

//     // ✅ ALWAYS recycle (even during stop)
//     if (symbol.y >= reelHeight) {
//       symbol.y -= reelHeight;
//       symbol.texture = this.getRandomTexture();
//     }

//     symbol.y = Math.round(symbol.y);
//   }
// }







// private alignToGrid(): void {
//   const reelHeight = this.getReelHeight();

//   // Step 1 — Normalize all symbols into reel range
//   for (const symbol of this.symbols) {
//     while (symbol.y >= reelHeight) {
//       symbol.y -= reelHeight;
//     }

//     while (symbol.y < 0) {
//       symbol.y += reelHeight;
//     }
//   }

//   // Step 2 — Find top-most symbol AFTER normalization
//   let minY = Infinity;

//   for (const symbol of this.symbols) {
//     if (symbol.y < minY) {
//       minY = symbol.y;
//     }
//   }

//   // Step 3 — Compute grid offset
//   const remainder = minY % this.SYMBOL_HEIGHT;
//   const adjustment = remainder;

//   // Step 4 — Shift entire reel strip
//   for (const symbol of this.symbols) {
//     symbol.y -= adjustment;

//     if (symbol.y < 0) {
//       symbol.y += reelHeight;
//     }

//     symbol.y = Math.round(symbol.y);
//   }
// }




// public stopSpin(): void {
//   this.isStopping = true;

//   // Pick a stop offset within one symbol height
//   this.stopOffset = Math.random() * this.SYMBOL_HEIGHT;
// }

// }
