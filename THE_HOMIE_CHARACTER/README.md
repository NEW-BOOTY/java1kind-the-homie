# THE HOMIE™ — Interactive Character Rig v1.0.0

Copyright © Devin B. Royal. All Rights Reserved.

One production-ready animated character: adult Black male, expressive brown
eyes, full black beard and mustache, backward black baseball cap, large
stylized head, short stocky muscular body, black fitted T-shirt, black
joggers, black sneakers. Semi-realistic 3D-inspired stylization, reconstructed
from the authoritative reference sheet `source/reference_sheet.jpg`.

## What this is

A **genuine, functional 2D parameter rig** — not a mockup, not renamed
images, not fake native files:

- `source/layered/the_homie.psd` — real multi-layer PSD (23 layers + 12-viseme
  group), verified by re-reading. Imports into Photoshop/GIMP/Cubism as
  editable parts.
- `runtime/rig.json` — the parameter rig: 24 parts, pivots, hierarchy,
  30 controllable parameters.
- `runtime/textures/` — PNG part textures + 12 viseme mouth sprites.
- `runtime/expressions/` — 15 individually triggerable, blendable expressions.
- `animations/` — 15 externally triggerable keyframed motion timelines.
- `integration/homie_runtime/` — Python runtime: renderer, adapter
  (11-function host API + 14 host events), lip-sync drivers.
- `integration/homie_widget.py` — PySide6 desktop avatar widget.
- `previews/demo.mp4` — headless-rendered proof of the actual character.
- `tests/` — pytest suite (assets, rig, integration).
- `documentation/ACCEPTANCE_REPORT.md` — measured results, limitations, every
  test's real outcome.

## What this is NOT

- Not Live2D `.cmo3`/`.moc3`: the proprietary Cubism Editor is unavailable in
  this environment (see `RIGGING_BLOCKER_AND_FALLBACK.md`). No fake Live2D
  files are included. The layered PSD + separated PNGs import cleanly into
  Cubism when the Editor is available.
- Not a 3D model: no GLB/Blender source is produced here (documented as a
  future commissioned path only).
- Not the AI companion app: no chatbot, AI model, voice engine, memory, OS,
  or backend. Character only.

## Quick start (Python 3.10+)

```bash
pip install Pillow numpy
python - <<'EOF'
from integration.homie_runtime.adapter import HomieAdapter
a = HomieAdapter('runtime/rig.json')
a.handle_event('AVATAR_GREETING')
for _ in range(90):
    p = a.update(1/30)
    frame = a.render_params(p, out_size=(360, 800))
    frame.save(f'frame_{_:04d}.png')
EOF
```

PySide6 widget (needs PySide6 + system Qt libs):

```bash
pip install PySide6
python integration/homie_widget.py
```

## Project structure

```
THE_HOMIE_CHARACTER/
  README.md  LICENSE_AND_RIGHTS.md  RIGGING_BLOCKER_AND_FALLBACK.md
  CHARACTER_MANIFEST.json  SHA256SUMS.txt
  source/        layered PSD, segmented PNG parts, viseme mouths, reference
  runtime/       rig.json, textures, expressions, lip-sync test cues
  animations/    15 motion timelines (JSON)
  previews/      demo.mp4, still previews
  integration/   homie_runtime/ (renderer, adapter, lip-sync), PySide6 widget,
                 integration guide, runnable demo
  tests/         pytest suite
  documentation/ character, rig, motions, lip-sync, licenses, acceptance report
```

## Measured performance (this environment)

- Offscreen render 720×1600: ~0.46 s/frame (~2 fps — offline use).
- Offscreen render 360×800: ~0.11 s/frame (~9 fps).
- PySide6 widget targets 30 fps at 300–420 px tall on Devin's MacBook Air
  (Intel, 8 GB). **Not measured here** — no display/EGL in this VM.

See `documentation/ACCEPTANCE_REPORT.md` for the full verified test record.
