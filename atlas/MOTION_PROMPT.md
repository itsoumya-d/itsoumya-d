# Atlas intro — motion brief

Written as a Prompt Motion brief, then implemented in the browser with CSS and one Hairline figure.

## Format

- 6 seconds, 60 fps, 1600 × 900, silent, one continuous shot.
- Near-black field (`#08090a`), bone type (`#f4f1e8`), one acid signal (`#d5ff4f`).
- No glows, particles, crossfades, or floating cards. One line, one field, one reveal.

## Timeline

- **0.0–0.8s** — A 64px signal line draws from the left at 900ms with `cubic-bezier(0.22, 1, 0.36, 1)`. The location eyebrow fades in.
- **0.1–1.1s** — `Soumya` masks up from below. The outline `Debnath` follows at 250ms, offset to the right, stroked instead of filled.
- **0.4–1.1s** — The lead sentence rises 18px and settles. The supporting sentence follows 100ms later.
- **0.6–1.3s** — The metadata, buttons, and relocation line arrive in 80ms steps. Nothing bounces.
- **0.3–1.3s** — The figure frame enters at 98.5% scale. The Terrain's 81 pillars rise around the pointer; the live caption starts.
- **1.2–5.6s** — A single vertical scan line crosses the frame, once. The figure can keep playing until the pointer enters.
- **4.8–5.8s** — The caption settles on `REST`. The frame holds. No end card.

## Interaction handoff

- After 6.2s, the automatic Terrain loop stops and waits for the pointer.
- `Replay motion` resets the copy reveal and the Terrain loop without reloading the page.
- Under `prefers-reduced-motion`, the copy appears in place, the Terrain rests, and the scan line does not run.

## Banned

- Particle bursts, neon glow, gradient text, typewriter effects, crossfades, and more than one accent color.
- A sequence that hides the project map behind an unskippable intro.
- Motion that continues when the tab is hidden.
