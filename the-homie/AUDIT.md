# THE HOMIE — Audit (2026-12-12)
Copyright © 2026 Devin B. Royal. All Rights Reserved.

## Sources audited
- `~/workspace/the-homie-character/THE_HOMIE_CHARACTER/` — character package v1.0.2 (manifest), README, CHARACTER_MANIFEST.json, runtime/rig.json, runtime/expressions/ (15 JSON), animations/ (15 JSON), runtime/textures/mouths/visemes.json (12), documentation/ACCEPTANCE_REPORT.md, previews/.
- `~/workspace/the-homie-phase0/` — inventory.md, module_map.md (read-only audit of Big-Homie companion code on Devin's Mac; Bridge-flapped, 8 files read, nothing run, nothing classified VERIFIED_OPERATIONAL).
- Goals: `the-homie-4-d-ai-character-build` (character only — explicitly no companion app/AI/voice/memory/backend) and `the-homie-3d-digital-human-and-creation-workstation` (3D/voice/memory workstation; Phase 0 audit + later phases each need go-ahead — not built here).

## Verified core (evidence in package)
- 2D parameter rig: 24 parts, 30 parameters with ranges/defaults (rig.json, canvas 720×1600, "Not Live2D. Head turn is a 2.5D approximation").
- 15 expressions with real param sets + viseme (e.g. happy: smile 0.8, cheek 0.5, viseme wide_smile; speaking: viseme null).
- 15 keyframed animations with duration/loop/authored expression/tracks (e.g. greeting 2.6s; idle 4.0s loop; walking 1.2s loop).
- 12 visemes: closed, A, E, I, O, U, MBP, FV, L, wide_smile, open, rounded.
- Package acceptance report: pytest 27/27 passed (2026-10-16), rendered previews/demo, lip-sync cue test with synthetic TTS (disclosed, not Devin's voice).
- Known package limits: no .cmo3/.moc3, front-view 2D only, no teeth in visemes, PSD not regenerated after texture repairs, iris_R half-missing held for Devin's decision, PySide6 widget headless-untested. `walking` keyframes thigh_L/thigh_R, which are not among the 30 rig parameters (flagged in studio findings).

## NOT verified / not claimed
- Full AI companion, voice engine, speech recognition, memory, 3D digital human: Phase 0 is filename/report-level evidence only (self-authored test report, not independently run). This platform does NOT claim or include any of it.

## What was built from the audit
Interactive browser character studio embedding the audited expression/animation/parameter/viseme data verbatim (extracted programmatically from the JSON sources). Character is rendered as original SVG driven by those parameters (source PNG textures are not redistributed in the Worker). Clients compose scenes (expression + animation + viseme + pose overrides + dialogue viseme plan + background), play keyframed animations, save scenes to their tenant workspace (D1), reload them, and export scene JSON.

Copyright © 2026 Devin B. Royal. All Rights Reserved.

## Deployment note (2026-12-12)
Dedicated D1 creation failed: Cloudflare error 7406, free-tier limit of 10 databases per account reached (8 pre-existing + j1k-ai-bridge + j1k-duke). No D1 was deleted. Per orchestrator direction, this platform shares the `j1k-ai-bridge` D1 (58d33597-3961-4ebb-9952-b5b03ff490b4) with all tables prefixed `the_homie_`; worker deployed manually with that binding. Tenant isolation by user_id is unchanged.
