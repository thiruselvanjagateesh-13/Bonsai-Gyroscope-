# Bonsai Terrace — 2D Gimbal Balance Game

A 2D HTML5 Canvas game where you balance a tilting platform on a bonsai terrace, manage concentric gimbal rings, prune growing branch knots, and survive external jolts and EMP pulses.

## Controls

- **Tilt Platform**: `A` / `D` or `ArrowLeft` / `ArrowRight`
- **Select Gimbal Ring**: `1`, `2`, `3` or click the on-screen switches (`Outer`, `Middle`, `Inner`)
- **Start / Advance**: `Enter`, `Space`, or Mouse Click
- **Instant Restart**: `R`

## Mechanics & Levels

- **Stability Meter**: Keep the platform level to recover stability; excessive tilt drains stability. Reach `0%` to lose, or survive the level timer to win.
- **Gimbal & Pruning**: The **Outer (canopy) ring** prunes growing branch knots for a `+3%` stability bonus.
- **Hazards**:
  - **External Jolts**: Directional warning cues precede sudden angular impulses.
  - **EMP Pulses**: Periodically lock the last-used ring switch for `4` seconds.
- **Levels**:
  - **Level 1 (Calm Terrace)**: Single platform with guided prompts (`30s`).
  - **Level 2 (Dual Platforms)**: Two tilting platforms with all hazards active (`35s`).

## Running Locally

Serve the project directory with any static HTTP server (required for ES modules), for example:

```sh
npx serve .
```

Then open the local URL in your browser.
