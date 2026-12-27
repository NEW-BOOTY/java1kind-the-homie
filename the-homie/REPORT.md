# THE HOMIE — Report (2026-12-12)
Copyright © 2026 Devin B. Royal. All Rights Reserved.

## Live
- URL: https://the-homie.java1kind.xyz/ — Worker `j1k-the-homie`, route `the-homie.java1kind.xyz/*`, proxied DNS AAAA. $0, no external sends, main site untouched.
- D1: dedicated creation failed (Cloudflare 7406, free-tier 10-database account limit; 8 pre-existing + j1k-ai-bridge + j1k-duke). No D1 deleted. Shares `j1k-ai-bridge` (58d33597-3961-4ebb-9952-b5b03ff490b4) with all tables prefixed `the_homie_`, per orchestrator direction; worker deployed manually with that binding (deploy_platform.py cannot create the dedicated DB). See deploy-state.json.

## Workflow (real)
Interactive character studio: original SVG character on stage driven by the audited rig data (15 expressions, 15 keyframed animations, 12 visemes, 30 parameters embedded verbatim from THE_HOMIE_CHARACTER JSON). Select expression/animation/viseme/background, fine-tune pose sliders, add dialogue for a deterministic viseme plan, play/stop animation playback (keyframe interpolation), save scene to tenant workspace, reload from history, export scene JSON (GET /api/export?id=, tenant-checked).

## Test evidence
- Local: `node tests.mjs` — 11/11 passed (catalog counts 15/15/12/30, happy+greeting resolution, viseme override, speaking-null-viseme finding, walking thigh-track warning, clamping, dialogue mapping, invalid-input errors, export shape, PBKDF2, isolation contract).
- Live journey (curl, 2026-12-12): /health 200 {status ok, expressions 15, animations 15, visemes 12}; landing 200 with studio + limitations; register A 200; save scene 200 (id 1, score 80, viseme wide_smile); invalid expression 400 with catalog list; export 200 (Opening greeting/happy/wide_smile); logout 200; records after logout 401; re-login 200; persistence after re-login: 1 record with saved title; register B 200; B records [] (isolation); B export of A's scene 404; audit A [login, logout, scene_exported, scene_saved, register]; /api/catalog 200 (15/15/12).
- Note: python-urllib requests were 403/1010 bot-filtered by Cloudflare from the VM; curl (default and browser UA) returned 200 — verification above is via curl.

## Package
- ZIP: ~/workspace/functional-platforms-20261212/zips/the-homie.zip (7 files: worker.js, tests.mjs, README.md, start.sh, wrangler.toml, deploy-state.json, AUDIT.md)
- SHA-256: cd97d720173f9847b71bc1ba7771d7d2b9b3cda31442a177e8c5d066845b31b0

## Limitations / blockers
- 2D front-view SVG studio render, not source PNG textures, not Live2D (.cmo3/.moc3 unavailable in source package), not 3D.
- No AI companion/chatbot/voice/memory — Phase 0 evidence is report/filename-level only; explicitly not claimed.
- Dialogue visemes are a deterministic letter mapping (planning aid), not phoneme lip sync.
- Shared D1 (above) until a dedicated slot frees up; `walking` animation's thigh_L/thigh_R tracks are outside the 30 rig parameters and are flagged in findings.
- Source package known issues carried in AUDIT.md (PSD stale, iris_R held for Devin, no teeth).

Copyright © 2026 Devin B. Royal. All Rights Reserved.
