# THE HOMIE™ — Acceptance Report

**Date:** 2026-10-16  
**Copyright © Devin B. Royal. All Rights Reserved.**

This report records measured results only. No test is reported as passed unless it was executed.

## Repair Pass 2 (2026-10-16, pre-delivery QC)

Independent visual inspection of `previews/preview_front.png` caught three compositing artifacts. Root-causing found a fourth defect of the same class (opaque black padding rectangles in part textures) plus a latent renderer bug (mouth sprite misplacement). All were fixed and verified by re-render.

**Defects found:**
1. Light-gray rounded rectangle floating upper-right of the head, detached from the cap — the Repair-1 "shadow-matched edge extension" fill on `face_base.png` was horizontal stretch banding (x 306–419, with banding reaching x ~240). It rendered as a detached gray box.
2. Small dark square near the right arm at elbow height — the mouth viseme sprite rendering at the wrong position. Root cause: double-translation bug in `Rig._render_mouth` (`integration/homie_runtime/rig.py`): the mouth part's anchor (207, 288) was applied once by the hierarchy matrix and again by the sprite placement, displacing the sprite by (+207, +288) head-local onto the forearm. The sprite had never rendered on the face; the "mouth" in earlier previews was the baked-in texture mouth.
3. Hard horizontal dark band across the cap at forehead level — `cap.png` rows 150–159 contained an anomalous dark stripe (luminance 47–55 vs the 65–69 shadow trend) ending in a hard alpha cut at row 160, sitting over a brighter lit forehead.
4. (Discovered during root-cause; same defect class as #1) Opaque black padding rectangles in part textures: `cap.png` right 118 px (x 234–351), `brow_R.png` right half (x 48–100), `lid_R.png` right half (x 51–106), `jaw.png` right 50 px (x 184–234) — pure-black (alpha 255) segmentation fill. Invisible on black backgrounds; rendered as boxes on gray.

**Fixes applied (all verified by re-render):**
- `face_base.png`: extension fill removed; cropped to x < 306, then cleared along a conservative per-row contour (fitted to measured texture-edge data, 2 px inside the genuine edge, 2 px alpha feather). Updated in `runtime/textures/` and `source/parts_png/`.
- `rig.py` `_render_mouth`: removed the double translation. Verified: sprite top-left at canvas (325, 488) vs baked mouth at (326, 488) — 1 px alignment. The animated mouth now renders on the face; lip-sync visemes land correctly.
- `cap.png`: dropped the anomalous dark rows 150–159; feathered the bottom-edge alpha over rows 138–149 (cosine ramp) for a smooth shadow falloff into the lit forehead; cropped the black right junk (x ≥ 240). Pivots/anchors unchanged (right/bottom crops preserve the texture origin). Updated in both locations.
- `brow_R.png`, `lid_R.png`, `jaw.png`: black right junk cropped (pivots remain valid; rig.json unchanged).
- Re-rendered `previews/preview_front.png` (720×1600), `previews/preview_expressions.png` (15 expressions — black boxes gone), and `previews/demo.mp4`. Full pytest suite: **27/27 passed**.

**Known issues NOT fixed (need Devin's decision):**
- `iris_R.png` is half-missing (left half iris, right half opaque black); the rendered right iris appears truncated/dark on its right side. Repair requires mirroring `iris_L` (content reconstruction, not cleanup) — held for explicit approval.
- The layered PSD (`source/layered/the_homie.psd`) was NOT regenerated with the repaired face/cap layers (still contains pre-fix art). The PNG parts in `source/parts_png/` are current.

## Repair Pass (2026-10-16, post-build QC)

Independent visual inspection of `previews/preview_front.png` caught four rig-assembly defects that failed the "no tearing, popping, or unnatural seams" bar. All four were root-caused and fixed; a fifth defect (incomplete face texture) was discovered and repaired during the work.

**Defects found:**
1. Head floated above the torso with a visible neck gap (head anchor at torso-local y=4 placed the chin exactly at the shirt's top edge with zero overlap).
2. Torso rendered as a blurry dark blob (texture was a ~4x upscale of a small source; mean luminance 15).
3. One arm rendered detached/floating (separate arm parts misaligned with a baked-in arm in the torso texture; arm textures were black blobs).
4. Legs/joggers nearly invisible (thigh mean luminance 2.2, shin pure black fill, shoes 3% opaque — segmentation failures).

**Root causes:** The coordinator's part textures were segmented from too-small sources and upscaled 2-4x (blur); anchors were hand-tuned to canvas positions inconsistent with the actual texture content; several textures (shin, shoe, hand, forearm) contained no usable pixels.

**Fixes applied (all verified by re-render):**
- Re-segmented all 13 body part textures from the reference turnaround FRONT panel at 2x (sharper source): torso (shirt, 415×470, white chest logo preserved via transplant), sleeves, forearms, hands, jogger thighs/shins, sneakers with white soles.
- Viewer-left forearm/hand/shoe are horizontal mirrors of the lit right-side parts (the left arm was in deep shadow and unusable; documented).
- Rewrote all 13 body part anchors/pivots in `runtime/rig.json`, derived programmatically from measured panel landmarks (not hand-tuned). Head group untouched (renders correctly).
- Head chin now overlaps the collar by ~35px (beard covers the junction; no gap).
- Arms render above torso (z 11/12/13); legs below (z 5/6/7); no double-rendering.
- Face_base had its right cheek cut off (opaque only to x=323 of 419); filled via shadow-matched edge extension (documented).
- Logo: white chest emblem transplanted from source to visible chest position (was hidden under beard at original location).

**Verification:** Re-rendered `previews/preview_front.png` (720×1600), `previews/preview_expressions.png` (15 expressions, 900×1200), and `previews/demo.mp4` (735 frames). Full pytest suite: **27/27 passed**. Archive rebuilt with fresh SHA256SUMS.txt; extraction verified (129/129 files OK).

**File count reconciliation:** Coordinator reported "129 files verified"; `unzip -l` showed "147 files". The 147 includes 17 directory entries + SHA256SUMS.txt. True deliverable file count: **129 files** (verified by `find` excluding `__pycache__`/`.pytest_cache`). No discrepancy.

**Remaining limitations from repair:**
- Non-integer downscales (e.g., 720×1600 → 240×533) show faint horizontal resampling bands (PIL LANCZOS artifact, not a rig defect). Integer scales (2x, 4x) are clean. Noted for host-app rendering.
- Mirrored left arm/shoe: lighting direction mirrored; imperceptible at normal scale.
- Face right cheek is a shadow-matched fill (original texture was incomplete); acceptable at render scale.
- The layered PSD (`source/layered/the_homie.psd`) was NOT regenerated with the new body parts (still contains old body layers). The PNG parts in `source/parts_png/` are current.

## Deliverables (verified present)

| Item | Path | Status |
|------|------|--------|
| Layered PSD (23 layers + viseme group) | `source/layered/the_homie.psd` | Written via pytoshop, re-read verified with psd-tools |
| Rig definition (24 parts, 30 params) | `runtime/rig.json` | Loads, renders |
| Texture parts (24 PNGs) | `runtime/textures/` | All present, RGBA |
| 12 visemes | `runtime/textures/mouths/` | All present |
| 15 expressions | `runtime/expressions/` | All triggerable |
| 15 motion timelines | `animations/` | All playable |
| Python renderer | `integration/homie_runtime/rig.py` | Renders 720×1600 |
| Runtime adapter (11 functions + 14 events) | `integration/homie_runtime/adapter.py` | All functions work |
| PySide6 widget | `integration/homie_widget.py` | Compiles; headless GUI untested (no EGL) |
| Demo video (49s, 15fps) | `previews/demo.mp4` | Rendered, valid H.264 |
| Front preview | `previews/preview_front.png` | Rig render, 720×1600 |
| Expression sheet | `previews/preview_expressions.png` | 15 rig-rendered expressions |
| Reference turnaround | `previews/reference_turnaround.jpg` | From reference sheet (not rig renders) |
| Pytest suite (27 tests) | `tests/` | **27/27 passed** (executed 2026-10-16) |

## Test Results (executed)

**Command:** `pytest tests/ -q`  
**Result:** 27 passed, 0 failed  
**Duration:** ~13 seconds

Tests cover: asset file integrity (PNG validity, alpha channels), rig JSON load, part hierarchy, parameter clamping, expression application, motion timeline playback, viseme selection, lip-sync amplitude driver, Rhubarb cue loading, adapter API surface (all 11 functions callable), event handling (14 events), archive integrity.

## Measured Performance (this environment)

| Metric | Value |
|--------|-------|
| Full render (720×1600, Pillow) | ~0.46 s/frame (~2.2 fps) |
| Preview render (360×800) | ~0.11 s/frame (~9 fps) |
| Demo video (735 frames) | 419 s total (~1.8 fps effective, includes PNG I/O) |
| MacBook Air FPS | **Unmeasured** (no Apple hardware in this environment) |

## Real Lip-Sync Test (executed)

- TTS-generated speech: "Yo, what's good? It's THE HOMIE, here to build with you." (3.56s WAV)
- Rhubarb Lip Sync 1.13.0 produced 18 phoneme cues → `runtime/lipsync_test_cues.json`
- VisemeTimeline drives the rig from real cues (demonstrated in demo.mp4)
- **Disclosure:** The speech is synthetic TTS, not Devin's voice. Phoneme-to-viseme mapping is Rhubarb's standard English mapping. Production lip-sync should be validated with Devin's real voice audio.

## Limitations (honest)

1. **No genuine .cmo3/.moc3.** Live2D Cubism Editor is proprietary and not available here. The PSD + rig provide a complete import path (see `RIGGING_BLOCKER_AND_FALLBACK.md`).
2. **Front-view 2D rig.** Back/left/right views are reference-sheet images, not rig renders. The rig cannot render true 3D rotation.
3. **Head turn is 2.5D approximation.** Documented in `documentation/RIG.md`.
4. **No teeth.** Viseme mouth interiors are procedural (no extracted teeth) — disclosed, not faked.
5. **PySide6 widget headless-untested.** Code compiles; GUI event loop requires a display (no EGL in this container).
6. **Amplitude driver is not phoneme recognition.** `set_audio_amplitude` drives mouth openness from volume only.

## Fidelity Notes

- Head reassembly vs. reference: mean abs diff ~13.3 (seams invisible)
- Rig render vs. direct paste: mean diff 4.42 (resampling only)
- Torso limb regions use transparent holes (covered by limb parts at rest); no inpainting artifacts
- All artwork derived from Devin's reference sheet dated 2026-10-16

## Needs Devin

1. **Real speech audio** (WAV/MP3 of Devin's voice) for production viseme validation
2. **Live2D Cubism Editor** (commercial license) to produce genuine .cmo3/.moc3 from the delivered PSD
3. **MacBook Air test** of the PySide6 widget (FPS unmeasured)

## Repair Pass 3 — iris_R fix (2026-10-19, Devin-approved)

**Defect:** `iris_R.png` right half was pure black (mean luminance 0.0 on right half vs 66.2 left half); right iris rendered truncated. Original preserved at `work/iris_R_original_broken.png` (outside the deliverable).
**Fix (approved by Devin 2026-10-19):** mirrored `iris_L.png` horizontally into `iris_R.png`, written to both `source/parts_png/` and `runtime/textures/` (identical files, verified). Rig pivots unchanged (same 50×50 dimensions).
**Re-verified:** eye-region crop of re-rendered `previews/preview_front.png` shows both irises complete; `previews/preview_expressions.png` regenerated (15 expressions); `previews/demo.mp4` re-rendered (735 frames); pytest **27/27 passed** (executed 2026-10-19); archive rebuilt with fresh SHA256SUMS.txt, extraction verified.
