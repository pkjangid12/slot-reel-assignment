## Q1. How would you structure this reel system so it can be reused across multiple slot games?

I would design the reel system as a modular, data-driven component decoupled from game themes and symbol assets. Reel behavior (spin speed, stop timing, easing, visible rows) would be configurable via external config files. Symbol textures, reel counts, and layouts would be injected at runtime rather than hardcoded. The Reel, ReelController, and SpinFlow would remain generic while game-specific UI and animations sit in separate layers. This allows the same reel engine to power multiple slot titles with minimal code changes.

---

## Q2. If this game later needs features like turbo spin or auto-spin, what changes would you make to your current design?

Turbo spin would primarily adjust reel speed, deceleration curves, and stop delays through configurable parameters rather than logic rewrites. Auto-spin would be implemented as a state machine layered above the spin controller, triggering spins based on counters or balance checks. I would expose spin lifecycle events (onSpinStart, onReelStop, onSpinComplete) so higher-level systems can orchestrate repeated spins cleanly. This keeps reel mechanics isolated while enabling feature scalability.

---

## Q3. What do you expect from a game artist when handing off slot symbol assets?

I expect symbols to be delivered in consistent aspect ratios or within a defined safe frame to avoid scaling artifacts. Assets should be exported in optimized atlases with clear naming conventions aligned to symbol IDs. Padding and bleed settings must prevent texture seams during scaling. Additionally, artists should provide reel frame overlays and background layers separately to maintain render layering flexibility.

---

## Q4. What information do you need from a game animator to correctly implement reel or Spine animations?

I would need the Spine export version, runtime target (PixiJS), and confirmed atlas format compatibility. Animation state names, loop settings, and transition expectations must be documented. Anchor points, scale references, and intended screen placement are also critical. If animations sync with reel events (spin, stop, win), timing markers or event callbacks should be provided.

---

## Q5. If the reference animation doesn’t perfectly match the provided assets, how would you handle it?

I would first validate whether the discrepancy is due to timing curves, symbol dimensions, or animation exports. Then I’d collaborate with art/animation teams to align expectations or request adjusted assets if required. If deadlines prevent re-export, I would approximate behavior via code (speed curves, easing tweaks) and document deviations. Clear communication ensures visual parity without blocking development.

---

## Q6. How would you explain this reel system to a junior developer joining the team?

I’d break the system into three layers: symbol strip rendering, spin mechanics, and spin orchestration. First, I’d explain how symbol pooling and vertical wrapping create the infinite reel illusion. Then I’d cover speed control, deceleration, and grid alignment during stops. Finally, I’d show how the ReelController coordinates multiple reels and sequential stopping. Code walkthroughs plus debug visualizations help accelerate understanding.

---

## Q7. How would you communicate progress or limitations to non-technical stakeholders (PM, Producer)?

I would communicate using outcome-focused language rather than technical jargon — for example, “Reel spins and stop timing are complete and match the reference.” Any blockers (e.g., incompatible animation exports) would be framed with impact, mitigation, and resolution timelines. Visual demos or short recordings help stakeholders quickly assess progress. Transparency ensures alignment without overwhelming them with implementation details.

---
