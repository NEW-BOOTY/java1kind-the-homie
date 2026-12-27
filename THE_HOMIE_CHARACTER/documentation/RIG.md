# Rig — JSON parameter rig

Copyright © Devin B. Royal. All Rights Reserved.

## Architecture

Independent 2D cutout (paper-doll) rig defined in `runtime/rig.json`:

- **24 parts** in a transform hierarchy (torso → head group → face parts;
  torso → upper arm → forearm → hand; torso → thigh → shin → shoe).
- **30 parameters**, all externally controllable, clamped to declared ranges.
- Each part: parent, pivot (rotation center, part-local), anchor (attach point,
  parent-local), z-order. Rendered back-to-front with single-affine Pillow
  warps (BICUBIC).

## Parameter list

head_x, head_y, head_z, brow_L_y, brow_R_y, brow_L_a, brow_R_a, blink,
eye_x, eye_y, jaw_open, mouth_open, smile, cheek, torso_x, breath, hip_sway,
shoulder_L/R, elbow_L/R, wrist_L/R, knee_L/R, ankle_L/R, scale, pos_x, pos_y,
plus string selector `viseme`.

## Capabilities and limits (declared before work, verified after)

| Capability | Declared | Verified |
|---|---|---|
| Reference analysis | supported | yes — sheet segmented |
| Accurate art | supported | yes — sheet's own pixels |
| Layered PSD | supported | yes — 23 layers + viseme group, re-read |
| Editable .cmo3 | REQUIRES EXTERNAL SOFTWARE | not produced (Cubism Editor) |
| Valid .moc3 | REQUIRES EXTERNAL SOFTWARE | not produced |
| Face rig | supported | yes — brows/eyes/lids/jaw/mouth |
| Body rig | supported | yes — arms/legs with pivots |
| Animations | supported | yes — 15 timelines |
| Audio-amplitude lip sync | supported | yes — tested |
| Viseme lip sync | supported | yes — Rhubarb timeline tested |
| Transparency | supported | yes — RGBA throughout, checkerboard proof |
| Runnable demonstration | supported | yes — demo.mp4 + PySide6 widget |
| Python integration | supported | yes — adapter + widget |
| Downloadable archive | supported | yes — zip + SHA-256 |
| Executed tests | supported | yes — pytest, see acceptance report |

## Known rig limits

- **Head turn is 2.5D** (translate + squash + parallax), not true 3D rotation.
  Documented in rig.json meta. Do not represent otherwise.
- Fingers are not individually articulated (mitten-style hands from the
  sheet).
- Cloth/hair physics: breathing oscillation only; no dynamic simulation.
- Extreme joint angles (>90°) can show paper-doll gaps — motions stay within
  tested ranges.
