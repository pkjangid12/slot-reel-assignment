# Slot Reel Spinning Animation — PixiJS Assignment

## Overview

This project implements a slot reel spinning system using **PixiJS v8 + TypeScript**.
The focus of the assignment is reel animation logic, asset handling, modular architecture, and animation flow matching a reference gameplay video.

The implementation recreates:

- Reel spinning animation
- Continuous symbol looping
- Smooth deceleration
- Sequential reel stopping (left → right)
- Masked viewport with 3 visible symbols
- Spin button interaction
- Modular scalable architecture

---

## Tech Stack

- **PixiJS v8**
- **TypeScript**
- **Vite**
- Spine runtime (integration attempted; see limitations)

---

## Project Structure

```
src/
├─ game/
│   ├─ Reel.ts
│   ├─ ReelController.ts
│   ├─ SlotGame.ts
│
├─ ui/
│   ├─ SpinButton.ts
│
├─ assets/
│   ├─ symbolPool/
│   ├─ ANIMATION/
│   └─ UI/
│
└─ index.ts
```

---

## Setup Instructions

1. Install dependencies

```bash
npm install
```

2. Run development server

```bash
npm run dev
```

3. Open browser

```
http://localhost:5173
```

---

## Reel System Implementation

### Reel Composition

Each reel consists of:

- **3 visible rows**
- **2 buffer rows**
- Total symbol pool: 5 per reel

Buffer rows ensure seamless looping without visible gaps.

---

### Symbol Management

- Symbols are **reused**, not recreated.
- Textures are randomly reassigned during wrap.
- Prevents memory churn and GC spikes.

---

### Vertical Scrolling

Symbols move using Pixi ticker:

```ts
symbol.y += speed * delta;
```

When exceeding reel height:

```ts
symbol.y -= reelHeight;
symbol.texture = getRandomTexture();
```

This creates an infinite strip illusion.

---

### Masking / Viewport

A rectangular mask clips reel visibility to exactly 3 symbols:

- Prevents buffer symbols from showing
- Maintains slot window illusion

---

### Spin Flow

1. User clicks **SPIN**
2. All reels start simultaneously
3. Continuous looping begins
4. Stop triggered after delay
5. Reels stop sequentially (left → right)
6. Symbols snap to grid alignment

---

### Deceleration Logic

Smooth stop achieved via friction model:

```ts
speed *= deceleration;
```

When speed falls below threshold:

- Reel stops
- Symbols align to grid
- Final layout locks

---

## Sequential Reel Stopping

Reels stop using timed offsets:

```
Reel 1 → stop
Reel 2 → + delay
Reel 3 → + delay
...
```

This replicates real slot machine behavior.

---

## Spin Button

Features implemented:

- Click interaction
- Disabled during spin
- Visual alpha feedback
- Re-enabled after reels stop

Encapsulated in its own UI class for reusability.

---

## Responsiveness

Current implementation supports:

- Window resize handling
- Reel area centering
- Proportional symbol scaling

Mobile UX polish is outside assignment scope but architecture supports it.

---

## Spine Animation Integration

Spine runtime was integrated and assets were loaded successfully at JSON level.

However, the provided Spine atlas was exported in a **sprite atlas format** rather than Spine runtime atlas format.

### Observed Issues

- Atlas used `bounds:` entries instead of Spine region metadata
- JSON referenced an `/Images/` directory not present in assets
- Runtime could not construct SkeletonData
- Resulted in `data cannot be null` error

### Mitigation

A placeholder animation container was prepared for future Spine integration pending corrected export.

---

## Assumptions

- Symbol outcomes are random (no RNG / paytable logic required)
- Reference video timing approximated visually
- Spine animation not required to drive reel logic
- UI polish kept minimal per assignment brief

---

## Limitations

- Spine animation playback blocked due to atlas export mismatch
- No win line highlighting implemented
- No sound integration
- No turbo / auto spin UI (architecture supports extension)

---

## Architecture & Scalability Notes

- Reel logic isolated from controller
- UI decoupled from game logic
- Symbol pooling prevents runtime allocations
- Spin flow state-driven
- Easily extensible for turbo / autoplay

---

## How Reference Video Was Matched

- Reel speed tuned visually
- Deceleration friction calibrated
- Sequential stop delays adjusted
- Grid snap alignment added
- Mask viewport matched symbol count

---

## Future Enhancements

- Turbo spin mode
- Auto-spin loop
- Win line highlights
- Spine win celebrations
- Reel blur FX during spin

---

## Author

Pradeep Kumar
PixiJS / HTML5 Game Developer

---
