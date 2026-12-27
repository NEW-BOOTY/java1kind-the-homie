# Rigging Blocker and Fallback — Live2D Cubism

Copyright © Devin B. Royal. All Rights Reserved.

## Precise blocker

Genuine editable `.cmo3` (Cubism project) and valid `.moc3` (Cubism runtime
model) **cannot be produced in this environment** because they require the
proprietary **Live2D Cubism Editor** (commercial software, GUI application),
which is not installed here and cannot run headless in this Linux VM.

- `.cmo3` is the Editor's proprietary project format (mesh deformation,
  parameter bindings, physics groups).
- `.moc3` is compiled from `.cmo3` by the Editor's exporter.
- There is no open-source tool that writes valid `.cmo3`/`.moc3`.
- Fabricating them (e.g., renaming images) would be fraud; this archive
  contains **zero** fake Live2D files.

**Status: REQUIRES EXTERNAL SOFTWARE** (Live2D Cubism Editor 4.x or later).

## Delivered fallback (functional, honest)

Instead, this archive delivers a **complete independent rig** that works today:

1. **Genuine layered PSD** (`source/layered/the_homie.psd`, 23 layers + a
   12-viseme mouth group, verified by re-reading with psd-tools).
2. **Separated PNG parts** (`source/parts_png/`, `runtime/textures/`) with
   pivots recorded in `runtime/rig.json`.
3. **JSON parameter rig** (`runtime/rig.json`): 24 parts, hierarchy, 30
   externally controllable parameters.
4. **Python renderer + adapter** (`integration/homie_runtime/`): renders the
   rig offscreen (Pillow) and in a PySide6 widget; implements the 11-function
   host API and 14 host events from the directive.

## How the delivered artwork imports into Cubism later

1. Open `source/layered/the_homie.psd` in the Cubism Editor (File → Open).
   Every body part, face part, and viseme mouth arrives as an independent
   editable layer, positioned on the 720×1600 canvas.
2. In Cubism: select each layer → "Create Mesh" (auto or manual) to generate
   deformable meshes.
3. Bind meshes to standard parameters (`ParamAngleX/Y/Z`, `ParamEyeL_Open`,
   `ParamMouthOpenY`, `ParamBrowLY`, etc.). Pivot points are documented in
   `runtime/rig.json` (`pivot` per part) and can be reproduced as deformer
   origins.
4. Recreate the 15 expressions as Cubism Expression files (blend values are in
   `runtime/expressions/*.json`) and the 15 motions as `.motion3.json`
   (keyframes in `animations/*.json` map 1:1 to Cubism motion curves).
5. Export `.cmo3` (File → Save) and `.moc3` + `.model3.json` (File → Export).

Estimated effort for a Cubism artist: 1–3 days (meshing + parameter binding),
because the artwork separation — the hard part — is already done.

## 3D path (not built here)

A fully rigged 3D GLB/glTF + Blender source was **not** attempted: no 3D
tooling or sculpting pipeline is available in this environment, and a rushed
3D conversion would not preserve the character's identity. Documented as a
future commissioned path only (requires a 3D character artist).
