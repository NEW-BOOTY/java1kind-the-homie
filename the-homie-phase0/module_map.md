# THE HOMIE™ — Phase 0 Module Map

Copyright © Devin B. Royal. All Rights Reserved.

**Scope held:** read-only, no code from Big-Homie was run, imported, extracted, unzipped, built, or tested. Nothing on the Mac was modified. No deploy, no spend.

**Critical honesty note on sources:** On 2026-11-25 the JAVA1KIND Bridge flapped repeatedly — `GET /health` and `GET /files/read` returned 502, then 530 / error 1033 (cloudflared down), then 30-second read timeouts, with windows of recovery in between. See `read_progress.log` and `reads_manifest.json`.
- The inventory is based on the **Bridge `/files/list` walk performed earlier the same day, 2026-11-24** (1,146 lines, preserved at `/tmp/walk_out.txt`, converted to `inventory.json` / `inventory.md`) because the fresh walk on 2026-11-25 failed at the root listing (502). No entries were invented.
- **8 files were successfully read in this audit** (saved in `reads/`): platform `README.md`, `pyproject.toml`, `requirements.txt`, `main.py`, `docs/BUILD_FROM_SOURCE.md` (docs sample; full docs listing is in the inventory), and `release_evidence/FEATURE_TRUTH_MATRIX.md`, `release_evidence/TEST_EXECUTION_REPORT.md`, `release_evidence/KNOWN_LIMITATIONS.md`.
- **4 key files could NOT be read** despite 2 full retry passes (3 retries each, sequential) plus extra single attempts: top-level `The_Homie.md` (8,682 B), `Portable Lifelong AI Companion.md` (37,239 B), `CHARACTER_ENGINEERING.md` (23,130 B), `Setup-homie.md` (1,882 B) — failures were timeouts / 502 / 530. Their contents are **not** summarised here.
- Module descriptions below are filename-derived **except** where a read file is explicitly cited. Nothing is classified VERIFIED_OPERATIONAL by this audit.

## Evidence actually read — what it does and does not prove

- **TEST_EXECUTION_REPORT.md** (read): a self-authored report claiming execution on 2026-10-04, macOS darwin, Python 3.13.15, pytest 9.1.1 — **203 passed / 3 skipped / 0 failed / 206 total, 44.49 s**, with per-file counts for all 21 test files (largest: test_tts_security 44, test_voice_pipeline 24, test_plugin_security 22). The 3 skips are hardware-gated GGUF-model tests, classified BLOCKED_EXTERNAL in the report itself. This audit did **not** run tests and saw no raw pytest logs, so the report is recorded as supporting evidence, not independent verification — all registry entries remain IMPLEMENTED_UNVERIFIED (audit-unverified) with the report counts attached per module.
- **FEATURE_TRUTH_MATRIX.md** (read, captured 2026-10-03): self-assessment claiming 47 IMPLEMENTED_AND_VERIFIED, 4 IMPLEMENTED_BUT_UNVERIFIED, 5 PARTIALLY_IMPLEMENTED, 1 stub, 7 missing-added, 5 BLOCKED_EXTERNAL. Notable partials/stubs it admits: semantic memory (lexical hashing), plugin permissions (documented, not enforced), integrations framework (webhook only), PDF ingestion (optional dep), wake word (text-only → audio-level), overlay (no headless test), cloud AI (no API key, BLOCKED_EXTERNAL), Windows installer / Developer ID signing / notarization (BLOCKED_EXTERNAL).
- **KNOWN_LIMITATIONS.md** (read): 8 external blockers (macOS/Windows signing, notarization, Windows/Linux packaging, paid cloud credentials, physical audio hardware, real-model CI); feature limits incl. wake word = audio energy-gate only (MEDIUM), plugin sandbox advisory only (MEDIUM), semantic embeddings = TF-IDF by default, memory aging manual-trigger only, automatic updates NOT_IMPLEMENTED, calendar/enterprise integrations NOT_IMPLEMENTED, multi-user NOT_IMPLEMENTED, Linux not formally supported, current build x86_64 not universal.
- **README.md / pyproject.toml / requirements.txt / main.py** (read): platform is `ai_companion_platform` v1.0.0, Python ≥3.10, entry point `main.py` → `companion.core.cli:main`. Dependencies confirm the stack: PySide6 6.10, faster-whisper, sqlcipher3 0.6.2, cryptography, sounddevice, numpy, PyYAML, psutil, requests, pyinstaller. README describes a local-first USB-portable companion with text/voice chat, persistent + semantic memory, local GGUF (llama-cpp-python) and optional cloud AI, encrypted storage, avatar, backup/restore, plugins, knowledge ingestion — recorded here as **documented claims**, consistent with the module/test inventory, not as audit-verified runtime behaviour.
- **docs/BUILD_FROM_SOURCE.md** (read, sample of `docs/`): build-from-source documentation exists and is substantive (3,079 B); the other 12+ docs were inventoried by name/size only.

## What exists, in one line

Big-Homie = character reference media + spec documents + three large single-file Python bootstraps at the top level, and a complete packaged Python companion application in `ai_companion_platform/` whose real source lives in `src/companion/` (28 modules, 109 Python files, 366,138 bytes inventoried there — see registry), with offline GGUF models, a Whisper speech model, 8 SQLite databases, a test suite (21 test files inventoried), release-evidence reports (27 files inventoried), docs (13+ files), and PyInstaller packaging output.

## src/companion module map (filename-derived only)

| Module | Files | What the filenames indicate |
|---|---:|---|
| (package root) | 2 | `__init__.py`, `__main__.py` entry points |
| acceptance | 3 | hardware.py (10,482 B), production.py — acceptance/qualification checks |
| ai | 15 | base, cloud, offline, inference, inference_worker, model_loader, model_registry (6,936 B), supervisor (8,727 B), switching, prompt, context, benchmark, hardware, provider_manager — pluggable local/cloud inference |
| analytics | 2 | tracker.py — usage analytics |
| avatar | 8 | animation, asset_manager, controller, interaction, overlay (4,160 B), registry (4,015 B), state — 2D avatar presentation layer (no 3D files inventoried) |
| backup | 2 | manager.py (7,926 B) |
| config | 3 | defaults.py, loader.py; plus platform `config/` JSONs: ai, avatar, backup, monitoring, plugins, security, settings, voice |
| conversation | 2 | controller.py |
| core | 7 | app.py (9,615 B), cli.py (9,546 B), events, fsutil, paths, storage_lock — runtime core |
| database | 3 | manager.py (9,807 B), schema.py (7,141 B) |
| deployment | 2 | release.py |
| desktop | 3 | application.py (20,797 B — largest src file), rendering.py — PySide-style desktop app (framework not confirmed, content not read) |
| installer | 3 | installer.py, first_run.py (5,811 B) |
| integrations | 2 | registry.py (14,081 B) |
| knowledge | 2 | ingestor.py (9,630 B) |
| logging | 2 | setup.py; platform `logs/` has audit, crash, installation, repair, system logs inventoried |
| memory | 10 | long_term.py (10,749 B), semantic.py (15,515 B), short_term, conversation, knowledge, project, search, recovery, manager — the largest functional cluster |
| monitoring | 2 | health.py (4,112 B) |
| notifications | 2 | notifier.py (5,180 B) |
| personality | 2 | loader.py (898 B — thin) |
| plugins | 3 | base.py, manager.py (8,367 B) |
| recovery | 2 | manager.py (1,662 B — thin) |
| security | 8 | encryption, identity, integrity, key_manager, secret_store (7,466 B), secure_storage, sqlcipher.py (14,171 B) |
| speech | 3 | stt.py (1,463 B), tts.py (6,278 B) |
| telemetry | 2 | collector.py |
| updater | 2 | updater.py (3,337 B) |
| usb | 7 | detector, monitor, provisioner, session_recovery, sync, validator — portable-USB support |
| voice | 5 | pipeline.py (8,914 B), recorder, vad, wakeword.py (9,067 B) |

## Platform-level findings (listing evidence only)

- **Offline models present:** `models/offline/qwen2.5-0.5b-instruct-q4_k_m.gguf` (491 MB) and `models/offline/unsloth.Q4_K_M.gguf` (2.02 GB); `models/speech/faster-whisper-tiny.en/model.bin` (75.5 MB). Presence only — inference was not run.
- **Databases present:** 8 SQLite files in `database/` (backups, conversations, knowledge, memory 45 KB, projects, settings, telemetry, users). Contents not inspected.
- **Tests present, not run:** `testing/tests/` — 21 test files inventoried (memory, memory_lifecycle, semantic_embeddings, plugin_security, tts_security, secret_store, security, voice_pipeline, knowledge_ingestor, integrations, avatar_ai, inference_supervisor, offline_integration, model_qualification, database, desktop_rendering, phase3_real_e2e, phase4_desktop_security, phase5_portability, reliability, usb) + `testing/conftest.py`.
- **Release evidence present:** `release_evidence/` — 27 files including FINAL_PRODUCTION_QUALIFICATION.md, SECURITY_ASSESSMENT.md, SYSTEM_ARCHITECTURE.md, DATABASE_QUALIFICATION.md, MEMORY_QUALIFICATION.md, VOICE_QUALIFICATION.md, USB_QUALIFICATION.md, BACKUP_RESTORE_E2E.json, PRODUCTION_RELEASE_MANIFEST.json (inventoried only). Three were read in this audit — TEST_EXECUTION_REPORT.md, FEATURE_TRUTH_MATRIX.md, KNOWN_LIMITATIONS.md — see the evidence section above. The rest remain claims-on-disk; this audit does not adopt them.
- **Packaging present:** `deployment/` — THE_HOMIE.spec, build.py, create_dmg.sh, sign_app.sh, notarize_app.sh, APPLE_SIGNING_STATUS.txt, BUILD_RECORD.json, RELEASE_MANIFEST.json, SHA256SUMS.txt, plus built PyInstaller output in `deployment/build/` (executable 13.7 MB). `deployment/dist/` exists (dir, 192 B) — excluded from detail per scope; 188 entries were counted in the source walk before exclusion.
- **Backups present:** `ai_companion_platform/backup/` top level has 10 entries: baseline dirs model_qualification_baseline_20260927, phase3_baseline_20260927, phase4_baseline_20260927, phase5_baseline_20260928_001142, source_baseline_20260927_172306, plus archives/, auto/, corrupt/, db_snapshots/ and a `.phase5_current_baseline` file. 372 deeper entries counted in the source walk, not listed per scope.
- **Character assets:** top-level reference PNGs/WEBP/JPGs and 2 MP4s, mirrored in `assets/avatar/`. The reference sheet (`2d_scene.png`, also uploaded by Devin 2026-11-25) is a **Live2D** reference — turnarounds, expression sheet, viseme mouth set, eye/blink set, layered PSD breakdown, Live2D rig parameters (ParamAngleX/Y/Z, EyeBall, Brow, Mouth, BodyAngle, Breath, Cap/Hair/Beard/Clothing Physics, Eye Tracking, Auto Blink, Audio Lip Sync). **No .blend, .glb, .gltf, .vrm, .fbx, or .usd file was inventoried anywhere in Big-Homie.**
- **Top-level bootstraps (not read in detail, per scope):** `bootstrap.py` 181,080 B; `Python_homie.py` 122,343 B; `bootstrap_homie.py` 80,658 B. Purpose taken from filenames/docs listings only; no instructions embedded in them are summarised here.
- **Skipped per scope (prompt/instruction files, not read):** `Bootstrap-prompt.md` (7,455 B), `Pyscrtipt-prompt.md` (7,559 B), `Execute-run-verify.md` (6,895 B).
- **Empty/placeholder folders:** most platform-root folders other than `src/` (ai, analytics, avatar, build, cache, conversation_db, core, memory, monitoring, etc.) inventoried as size-64/96 dirs with no contents reached — either genuinely empty placeholders mirroring the src layout, or unreached by the source walk. Listed honestly in inventory.json `coverage_gaps` (59 dirs with no children inventoried).

## Key gaps against the new Master Directive

1. **No genuine 3D asset exists in Big-Homie** — no mesh, rig, blend shapes, or 3D export formats inventoried. The character is a Live2D design + a 2D avatar code layer. Phase 1 is greenfield, not an upgrade.
2. **No virtual-world / environment geometry inventoried** — no scenes, rooms, navmeshes, or 3D environment assets. The World Engine does not exist yet in this tree.
3. **Voice/speech code exists but is unverified** — voice pipeline + wakeword + STT/TTS files and a Whisper tiny model are present; lip-sync is Live2D-parameter-based per the reference sheet; nothing was run.
4. **Capability contents unverified by this audit across the board** — all 36 registry entries are IMPLEMENTED_UNVERIFIED (audit-unverified). A self-authored test report claiming 203/206 passed (2026-10-04) was read and is attached per-module in the registry, but this audit ran no tests (scope prohibition) and saw no raw logs, and the 4 top-level spec docs could not be read at all (Bridge failures).
5. **Bridge reliability is itself a blocker** — the Mac-side Bridge/tunnel flapped 502 → 530/1033 → timeouts throughout 2026-11-25, exactly the failure mode recorded on 2026-11-20. Any Phase 1 work depending on live Bridge reads needs the Bridge + cloudflared running stably on the Mac first.

## Appendix — 3D tooling feasibility (this VM only, checked 2026-11-25)

- `blender`: **NOT installed** (`which blender` empty)
- `python3`: /usr/bin/python3, Python 3.12.3
- `node`: /usr/bin/node, v24.22.1 (npm/npx present)
- `ffmpeg`: /usr/bin/ffmpeg, version 8.1.2
- `trimesh`: **not present** in pip list
- `pygltflib`: **not present** in pip list

Verdict: this VM today has **no 3D authoring/rigging toolchain** (no Blender, no glTF Python libraries). It has the runtimes to build a Three.js/WebGL front end (Node 24) and to process media (ffmpeg). Genuine editable, rigged 3D production (BLEND/GLB/VRM) is BLOCKED_EXTERNAL in this environment until a toolchain is installed (a $0 install of Blender + pip packages is technically possible but is a separate, owner-approved step outside Phase 0's read-only scope) or the asset is authored on Devin's Mac.
