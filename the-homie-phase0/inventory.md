# THE HOMIE — Phase 0 Inventory

Copyright © Devin B. Royal. All Rights Reserved.

Root: `/Volumes/INTELLECTUAL-PROPERTY/Big-Homie`

Entries listed: 519 (383 files, 136 dirs)

## Provenance & honesty note

Derived from a Bridge /files/list walk performed earlier the same day (2026-11-24, /tmp/walk_out.txt, 1146 lines, generated via bridge_api.py) because a fresh walk on 2026-11-25 failed: GET /health returned 502, then 530/error 1033, then read timeouts (Bridge server / cloudflared on the Mac intermittently down). No entries were invented; areas the earlier walk did not reach are listed under coverage_gaps.

## Exclusions (per approved scope)

- skip-name dirs (.venv/__pycache__/.pytest_cache): 65 entries excluded from detail listing
- ai_companion_platform/backup/ subtree (noted only): 372 entries excluded from detail listing
- ai_companion_platform/deployment/dist/ subtree (noted only): 188 entries excluded from detail listing

## Walk failures in source walk

- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/deployment/dist/THE HOMIE/_internal/numpy The read operation timed out
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/deployment/dist/THE HOMIE/_internal/numpy-2.5.3.dist-info The read operation timed out

## Coverage gaps — dirs with no children inventoried

- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/ai
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/analytics
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/build
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/cache
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/conversation_db
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/core
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/installer
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/integrations
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/logging
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/memory
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/monitoring
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/notifications
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/plugins
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/profiles
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/recovery
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/security
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/sessions
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/speech
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/telemetry
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/temp
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/vector_db
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/voice
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/workspace
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/assets/audio
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/assets/icons
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/backup/archives
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/backup/auto
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/backup/corrupt
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/backup/db_snapshots
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/backup/model_qualification_baseline_20260927
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/backup/phase3_baseline_20260927
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/backup/phase4_baseline_20260927
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/backup/phase5_baseline_20260928_001142
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/backup/source_baseline_20260927_172306
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/deployment/dist
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/api
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/knowledge/documents
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/models/cloud
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/personality/profiles
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/updater/incoming
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/user_data/config
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/user_data/databases
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/user_data/logs
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/user_data/memory
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/user_data/models
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/user_data/personality
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/user_data/recovery
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/user_data/updates
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/usb/COMPANION/backups
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/usb/COMPANION/config
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/usb/COMPANION/identity
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/usb/COMPANION/keys
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/usb/COMPANION/logs
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/usb/COMPANION/memory
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/usb/COMPANION/models
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/usb/COMPANION/recovery
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/usb/COMPANION/sessions
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/usb/COMPANION/updates
- /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/models/speech/faster-whisper-tiny.en/.cache/huggingface

## Entries

| Type | Size | Path |
|---|---:|---|
| FILE | 10244 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/.DS_Store |
| FILE | 2600766 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/2D6BA92F-8BBA-4ED3-A87B-49BB3218344D.PNG |
| FILE | 1382759 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/2d_scene.png |
| FILE | 1621706 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/3E4111F2-52D8-4F0F-A6D2-3649245048FC.PNG |
| FILE | 269261 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/818365627_2331060457638373_125192760884391820_n.WEBP |
| FILE | 2389933 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/AQN14HQANB4bta7qIVDfj9RKIiDH7qqPYbRdR68keQtTg21UyMvWCgvYOASWAOM2E8yoton0yB90Ik8u_JrNVVgsATw34mCnM6yycoI.MP4 |
| FILE | 8398474 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/Big Homie.zip |
| FILE | 7455 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/Bootstrap-prompt.md |
| FILE | 23130 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/CHARACTER_ENGINEERING.md |
| FILE | 6895 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/Execute-run-verify.md |
| FILE | 113308 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/IMG_2666.jpg |
| FILE | 257985 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/IMG_2675.jpg |
| FILE | 37239 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/Portable Lifelong AI Companion.md |
| FILE | 7559 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/Pyscrtipt-prompt.md |
| FILE | 122343 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/Python_homie.py |
| FILE | 1882 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/Setup-homie.md |
| FILE | 8682 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/The_Homie.md |
| FILE | 997214 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/_users_a68dc63b-e871-445d-8c70-b01c50d89031_generated_f773e88a-987b-4b28-bb8b-b47748e2a298_generated_video.MP4 |
| DIR | 2080 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform |
| FILE | 181080 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/bootstrap.py |
| FILE | 80658 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/bootstrap_homie.py |
| DIR | 96 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/companion |
| FILE | 23130 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/homie-charater.txt |
| FILE | 26628 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/.DS_Store |
| DIR | 128 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/.factory |
| DIR | 96 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/.github |
| FILE | 674 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/.gitignore |
| FILE | 593 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/LICENSE |
| FILE | 4234 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/README.md |
| FILE | 105720 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/SBOM.cdx.json |
| FILE | 34860 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/THE_HOMIE_Complete_User_Guide.pdf |
| FILE | 21571 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/THE_HOMIE_Project_Overview.pdf |
| FILE | 5727 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/THIRD_PARTY_NOTICES.txt |
| DIR | 64 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/ai |
| DIR | 64 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/analytics |
| DIR | 192 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/assets |
| DIR | 256 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/avatar |
| DIR | 384 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/backup |
| DIR | 64 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/build |
| DIR | 64 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/cache |
| DIR | 320 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/config |
| DIR | 64 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/conversation_db |
| DIR | 64 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/core |
| DIR | 320 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/database |
| DIR | 864 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/deployment |
| DIR | 576 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs |
| FILE | 2750322 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/homie-n-pieces.png |
| FILE | 861 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/install.bat |
| FILE | 805 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/install.sh |
| DIR | 64 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/installer |
| DIR | 64 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/integrations |
| DIR | 96 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/knowledge |
| DIR | 64 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/logging |
| DIR | 256 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/logs |
| FILE | 743 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/main.py |
| DIR | 64 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/memory |
| DIR | 192 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/models |
| DIR | 64 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/monitoring |
| DIR | 64 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/notifications |
| DIR | 96 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/personality |
| DIR | 64 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/plugins |
| DIR | 64 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/profiles |
| FILE | 889 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/pyproject.toml |
| DIR | 64 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/recovery |
| DIR | 928 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/release_evidence |
| FILE | 648 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/requirements-optional.txt |
| FILE | 700 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/requirements.txt |
| FILE | 638 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/run.bat |
| FILE | 589 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/run.sh |
| DIR | 64 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/security |
| DIR | 64 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/sessions |
| DIR | 96 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/settings |
| DIR | 64 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/speech |
| DIR | 96 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src |
| DIR | 64 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/telemetry |
| DIR | 64 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/temp |
| DIR | 192 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/testing |
| DIR | 96 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/updater |
| DIR | 128 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/usb |
| DIR | 544 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/user_data |
| DIR | 64 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/vector_db |
| DIR | 64 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/voice |
| FILE | 2621 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/work_phase5_hashes.txt |
| DIR | 64 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/workspace |
| FILE | 257985 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/companion/IMG_2.png |
| FILE | 323 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/.factory/factory.json |
| FILE | 22894 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/.factory/manifest.json |
| DIR | 96 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/.github/workflows |
| FILE | 6148 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/assets/.DS_Store |
| DIR | 64 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/assets/audio |
| DIR | 544 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/assets/avatar |
| DIR | 64 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/assets/icons |
| FILE | 6148 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/avatar/.DS_Store |
| FILE | 1382759 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/avatar/2d_scene.png |
| FILE | 7821723 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/avatar/Archive.zip |
| FILE | 155384 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/avatar/HEAD_Shot.png |
| FILE | 257985 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/avatar/IMG_2.jpg |
| FILE | 2750322 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/avatar/homie-n-pieces.png |
| FILE | 39 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/backup/.phase5_current_baseline |
| DIR | 64 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/backup/archives |
| DIR | 64 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/backup/auto |
| DIR | 64 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/backup/corrupt |
| DIR | 64 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/backup/db_snapshots |
| DIR | 256 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/backup/model_qualification_baseline_20260927 |
| DIR | 128 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/backup/phase3_baseline_20260927 |
| DIR | 128 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/backup/phase4_baseline_20260927 |
| DIR | 128 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/backup/phase5_baseline_20260928_001142 |
| DIR | 160 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/backup/source_baseline_20260927_172306 |
| FILE | 915 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/config/ai.json |
| FILE | 439 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/config/avatar.json |
| FILE | 324 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/config/backup.json |
| FILE | 311 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/config/monitoring.json |
| FILE | 364 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/config/plugins.json |
| FILE | 380 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/config/security.json |
| FILE | 662 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/config/settings.json |
| FILE | 510 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/config/voice.json |
| FILE | 20480 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/database/backups.db |
| FILE | 28672 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/database/conversations.db |
| FILE | 28672 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/database/knowledge.db |
| FILE | 45056 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/database/memory.db |
| FILE | 32768 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/database/projects.db |
| FILE | 32768 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/database/settings.db |
| FILE | 24576 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/database/telemetry.db |
| FILE | 28672 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/database/users.db |
| FILE | 6148 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/deployment/.DS_Store |
| FILE | 30 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/deployment/APPLE_SIGNING_STATUS.txt |
| FILE | 2623 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/deployment/BUILD_RECORD.json |
| FILE | 1208 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/deployment/COMPANION_MODE_INFERENCE_REPORT.json |
| FILE | 474 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/deployment/COMPANION_MODE_SQLCIPHER_REPORT.json |
| FILE | 1209 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/deployment/DMG_INSTALLED_INFERENCE_REPORT.json |
| FILE | 474 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/deployment/DMG_INSTALLED_SQLCIPHER_REPORT.json |
| FILE | 205 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/deployment/EXTENDED_RELIABILITY_REPORT.json |
| FILE | 1211 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/deployment/PACKAGED_INFERENCE_REPORT.json |
| FILE | 474 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/deployment/PACKAGED_SQLCIPHER_REPORT.json |
| FILE | 2090 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/deployment/PHASE5_COMMAND_LOG.txt |
| FILE | 960 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/deployment/RELEASE_MANIFEST.json |
| FILE | 307 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/deployment/SHA256SUMS.txt |
| FILE | 1284 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/deployment/THE_HOMIE.spec |
| DIR | 96 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/deployment/build |
| FILE | 1426 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/deployment/build.py |
| FILE | 804 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/deployment/create_dmg.sh |
| FILE | 6704 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/deployment/desktop_main.py |
| DIR | 192 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/deployment/dist |
| FILE | 244 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/deployment/entitlements.plist |
| FILE | 426 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/deployment/notarize_app.sh |
| FILE | 962 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/deployment/owner_production_acceptance.sh |
| FILE | 3519 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/deployment/phase5_reliability.py |
| FILE | 851 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/deployment/sign_app.sh |
| FILE | 6148 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/.DS_Store |
| FILE | 3079 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/BUILD_FROM_SOURCE.md |
| FILE | 3356 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/INSTALL.md |
| FILE | 3614 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/MODEL_GUIDE.md |
| FILE | 3590 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/PLUGIN_DEVELOPMENT.md |
| FILE | 3183 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/PRIVACY.md |
| FILE | 3928 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/RECOVERY.md |
| FILE | 5641 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/RELEASE_NOTES_1.0.0.md |
| FILE | 4133 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/RELEASE_PROCESS.md |
| FILE | 5462 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/SECURITY.md |
| FILE | 3401 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/TROUBLESHOOTING.md |
| FILE | 3348 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/USB_GUIDE.md |
| FILE | 6248 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/USER_GUIDE.md |
| DIR | 64 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/api |
| DIR | 1344 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/engineering |
| FILE | 1671 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/generate_docs.py |
| DIR | 64 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/knowledge/documents |
| FILE | 6148 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/logs/.DS_Store |
| DIR | 96 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/logs/audit_logs |
| DIR | 128 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/logs/crash_logs |
| DIR | 128 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/logs/installation_logs |
| DIR | 96 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/logs/repair_logs |
| DIR | 160 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/logs/system_logs |
| FILE | 8196 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/models/.DS_Store |
| DIR | 64 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/models/cloud |
| DIR | 192 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/models/offline |
| DIR | 96 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/models/speech |
| DIR | 64 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/personality/profiles |
| FILE | 1176 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/release_evidence/BACKUP_RESTORE_E2E.json |
| FILE | 2119 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/release_evidence/BACKUP_RESTORE_REPORT.md |
| FILE | 863 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/release_evidence/CHECKSUM_VERIFICATION.json |
| FILE | 3700 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/release_evidence/DATABASE_QUALIFICATION.md |
| FILE | 3436 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/release_evidence/DEPENDENCY_AUDIT.md |
| FILE | 2095 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/release_evidence/EXTERNAL_DEPENDENCIES.md |
| FILE | 7616 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/release_evidence/FEATURE_TRUTH_MATRIX.md |
| FILE | 4736 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/release_evidence/FINAL_PRODUCTION_QUALIFICATION.md |
| FILE | 1850 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/release_evidence/GA_RELEASE_SEAL.md |
| FILE | 1142 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/release_evidence/HARDWARE_QUALIFICATION.json |
| FILE | 1161 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/release_evidence/HARDWARE_QUALIFICATION.md |
| FILE | 2200 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/release_evidence/INTEGRATION_REPORT.md |
| FILE | 3484 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/release_evidence/KNOWN_LIMITATIONS.md |
| FILE | 3605 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/release_evidence/MEMORY_QUALIFICATION.md |
| FILE | 1767 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/release_evidence/PACKAGED_E2E_REPORT.json |
| FILE | 3499 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/release_evidence/PACKAGING_REPORT.md |
| FILE | 2251 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/release_evidence/PERFORMANCE_REPORT.md |
| FILE | 566 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/release_evidence/PRIVACY_NETWORK_REPORT.json |
| FILE | 2498 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/release_evidence/PRIVACY_NETWORK_REPORT.md |
| FILE | 6891 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/release_evidence/PRODUCTION_RELEASE_MANIFEST.json |
| FILE | 1996 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/release_evidence/RELEASE_ARTIFACTS.md |
| FILE | 14741 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/release_evidence/REPOSITORY_BASELINE.md |
| FILE | 5236 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/release_evidence/SECURITY_ASSESSMENT.md |
| FILE | 7303 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/release_evidence/SYSTEM_ARCHITECTURE.md |
| FILE | 3733 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/release_evidence/TEST_EXECUTION_REPORT.md |
| FILE | 3018 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/release_evidence/USB_QUALIFICATION.md |
| FILE | 2902 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/release_evidence/VOICE_QUALIFICATION.md |
| FILE | 3832 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/settings/sqlcipher.json |
| DIR | 1024 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion |
| FILE | 6148 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/testing/.DS_Store |
| FILE | 627 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/testing/conftest.py |
| DIR | 768 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/testing/tests |
| DIR | 64 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/updater/incoming |
| FILE | 6148 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/usb/.DS_Store |
| DIR | 512 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/usb/COMPANION |
| FILE | 10244 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/user_data/.DS_Store |
| FILE | 79 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/user_data/.homie-writer-lock.json |
| DIR | 128 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/user_data/backups |
| DIR | 64 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/user_data/config |
| DIR | 64 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/user_data/databases |
| DIR | 96 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/user_data/identity |
| DIR | 96 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/user_data/keys |
| DIR | 64 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/user_data/logs |
| DIR | 64 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/user_data/memory |
| DIR | 64 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/user_data/models |
| DIR | 64 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/user_data/personality |
| DIR | 64 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/user_data/recovery |
| DIR | 96 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/user_data/sessions |
| DIR | 128 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/user_data/settings |
| DIR | 64 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/user_data/updates |
| FILE | 7913 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/.github/workflows/ci.yml |
| FILE | 6148 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/assets/avatar/.DS_Store |
| FILE | 214 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/assets/avatar/._2D6BA92F-8BBA-4ED3-A87B-49BB3218344D.PNG |
| FILE | 214 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/assets/avatar/._3E4111F2-52D8-4F0F-A6D2-3649245048FC.PNG |
| FILE | 214 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/assets/avatar/._818353626_3123846174475264_6786171812647867271_n.WEBP |
| FILE | 214 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/assets/avatar/._AQN14HQANB4bta7qIVDfj9RKIiDH7qqPYbRdR68keQtTg21UyMvWCgvYOASWAOM2E8yoton0yB90Ik8u_JrNVVgsATw34mCnM6yycoI.MP4 |
| FILE | 214 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/assets/avatar/.__users_a68dc63b-e871-445d-8c70-b01c50d89031_generated_f773e88a-987b-4b28-bb8b-b47748e2a298_generated_video.MP4 |
| FILE | 2600766 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/assets/avatar/2D6BA92F-8BBA-4ED3-A87B-49BB3218344D.PNG |
| FILE | 1621706 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/assets/avatar/3E4111F2-52D8-4F0F-A6D2-3649245048FC.PNG |
| FILE | 317757 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/assets/avatar/818353626_3123846174475264_6786171812647867271_n.WEBP |
| FILE | 2389933 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/assets/avatar/AQN14HQANB4bta7qIVDfj9RKIiDH7qqPYbRdR68keQtTg21UyMvWCgvYOASWAOM2E8yoton0yB90Ik8u_JrNVVgsATw34mCnM6yycoI.MP4 |
| FILE | 7817272 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/assets/avatar/Archive.zip |
| FILE | 257985 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/assets/avatar/IMG_2.jpg |
| FILE | 997214 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/assets/avatar/_users_a68dc63b-e871-445d-8c70-b01c50d89031_generated_f773e88a-987b-4b28-bb8b-b47748e2a298_generated_video.MP4 |
| DIR | 160 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/assets/avatar/originals |
| FILE | 2760 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/assets/avatar/registry.json |
| DIR | 480 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/deployment/build/THE_HOMIE |
| FILE | 704 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/engineering/AVATAR_INTEGRATION.md |
| FILE | 581 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/engineering/CODE_SIGNING.md |
| FILE | 1615 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/engineering/COMPANION_MODE.md |
| FILE | 1001 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/engineering/DEPENDENCY_LICENSE_AUDIT.md |
| FILE | 622 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/engineering/DESKTOP_APPLICATION.md |
| FILE | 1485 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/engineering/DISASTER_RECOVERY.md |
| FILE | 1507 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/engineering/ENCRYPTION_ASSESSMENT.md |
| FILE | 630 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/engineering/HARDWARE_ACCEPTANCE.md |
| FILE | 741 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/engineering/HARDWARE_PROFILE.md |
| FILE | 1223 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/engineering/INFERENCE_SUPERVISOR.md |
| FILE | 862 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/engineering/INSTALLATION.md |
| FILE | 676 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/engineering/KNOWN_LIMITATIONS.md |
| FILE | 732 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/engineering/MACOS_PACKAGING.md |
| FILE | 1290 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/engineering/MEMORY_GOVERNANCE.md |
| FILE | 1207 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/engineering/MODEL_QUALIFICATION_BASELINE.md |
| FILE | 1492 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/engineering/MODEL_QUALIFICATION_REPORT.md |
| FILE | 944 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/engineering/MODEL_REGISTRY.md |
| FILE | 426 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/engineering/NOTARIZATION.md |
| FILE | 1296 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/engineering/OFFLINE_INFERENCE_BENCHMARKS.md |
| FILE | 2708 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/engineering/OFFLINE_MEMORY_IMPLEMENTATION.md |
| FILE | 1459 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/engineering/PHASE3_IMPLEMENTATION_REPORT.md |
| FILE | 896 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/engineering/PHASE3_RELEASE_MANIFEST.json |
| FILE | 1297 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/engineering/PHASE3_TEST_RESULTS.md |
| FILE | 784 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/engineering/PHASE4_BASELINE.md |
| FILE | 1458 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/engineering/PHASE4_IMPLEMENTATION_MATRIX.md |
| FILE | 1090 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/engineering/PHASE4_IMPLEMENTATION_REPORT.md |
| FILE | 922 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/engineering/PHASE4_PERFORMANCE.md |
| FILE | 965 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/engineering/PHASE4_RELEASE_MANIFEST.json |
| FILE | 1517 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/engineering/PHASE4_TEST_RESULTS.md |
| FILE | 1250 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/engineering/PHASE5_BASELINE.md |
| FILE | 647 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/engineering/PORTABLE_MODE.md |
| FILE | 690 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/engineering/PORTABLE_STORAGE_INTEGRATION.md |
| FILE | 934 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/engineering/SELF_CONTAINED_PACKAGING.md |
| FILE | 1561 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/engineering/SQLCIPHER_MIGRATION_REPORT.md |
| FILE | 1278 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/engineering/SQLCIPHER_PRODUCTION_CUTOVER.md |
| FILE | 1150 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/engineering/SQLCIPHER_RUNTIME_QUALIFICATION.md |
| FILE | 605 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/engineering/USER_GUIDE.md |
| FILE | 682 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/engineering/VOICE_PIPELINE.md |
| FILE | 926 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/engineering/model_qualification_report.json |
| FILE | 1203 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/docs/engineering/offline_memory_report.json |
| FILE | 19643 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/logs/audit_logs/audit.log |
| FILE | 770 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/logs/crash_logs/crash_20260927_221247.log |
| FILE | 994 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/logs/crash_logs/crash_20260928_001841.log |
| FILE | 11644 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/logs/installation_logs/bootstrap.log |
| FILE | 0 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/logs/installation_logs/install.log |
| FILE | 0 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/logs/repair_logs/repair.log |
| FILE | 11644 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/logs/system_logs/bootstrap_system.log |
| FILE | 4399 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/logs/system_logs/system.log |
| FILE | 213 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/logs/system_logs/verify_20260921_141159.json |
| FILE | 47 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/models/offline/active_model.json |
| FILE | 491400032 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/models/offline/qwen2.5-0.5b-instruct-q4_k_m.gguf |
| FILE | 6480 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/models/offline/registry.json |
| FILE | 2019374272 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/models/offline/unsloth.Q4_K_M.gguf |
| DIR | 224 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/models/speech/faster-whisper-tiny.en |
| FILE | 916 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/__init__.py |
| FILE | 614 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/__main__.py |
| DIR | 192 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/acceptance |
| DIR | 576 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/ai |
| DIR | 160 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/analytics |
| DIR | 352 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/avatar |
| DIR | 160 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/backup |
| DIR | 192 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/config |
| DIR | 160 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/conversation |
| DIR | 320 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/core |
| DIR | 192 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/database |
| DIR | 160 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/deployment |
| DIR | 192 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/desktop |
| DIR | 192 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/installer |
| DIR | 160 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/integrations |
| DIR | 160 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/knowledge |
| DIR | 160 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/logging |
| DIR | 416 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/memory |
| DIR | 160 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/monitoring |
| DIR | 160 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/notifications |
| DIR | 160 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/personality |
| DIR | 192 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/plugins |
| DIR | 160 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/recovery |
| DIR | 352 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/security |
| DIR | 192 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/speech |
| DIR | 160 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/telemetry |
| DIR | 160 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/updater |
| DIR | 320 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/usb |
| DIR | 256 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/voice |
| FILE | 4244 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/testing/tests/test_avatar_ai.py |
| FILE | 1199 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/testing/tests/test_database.py |
| FILE | 917 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/testing/tests/test_desktop_rendering.py |
| FILE | 2834 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/testing/tests/test_inference_supervisor.py |
| FILE | 6590 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/testing/tests/test_integrations.py |
| FILE | 6207 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/testing/tests/test_knowledge_ingestor.py |
| FILE | 3360 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/testing/tests/test_memory.py |
| FILE | 5672 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/testing/tests/test_memory_lifecycle.py |
| FILE | 2360 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/testing/tests/test_model_qualification.py |
| FILE | 2784 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/testing/tests/test_offline_integration.py |
| FILE | 3717 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/testing/tests/test_phase3_real_e2e.py |
| FILE | 2941 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/testing/tests/test_phase4_desktop_security.py |
| FILE | 2186 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/testing/tests/test_phase5_portability.py |
| FILE | 12568 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/testing/tests/test_plugin_security.py |
| FILE | 1699 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/testing/tests/test_reliability.py |
| FILE | 4687 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/testing/tests/test_secret_store.py |
| FILE | 2183 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/testing/tests/test_security.py |
| FILE | 6758 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/testing/tests/test_semantic_embeddings.py |
| FILE | 13406 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/testing/tests/test_tts_security.py |
| FILE | 1955 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/testing/tests/test_usb.py |
| FILE | 10359 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/testing/tests/test_voice_pipeline.py |
| FILE | 447 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/usb/COMPANION/.companion_usb.json |
| DIR | 64 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/usb/COMPANION/backups |
| DIR | 64 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/usb/COMPANION/config |
| DIR | 320 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/usb/COMPANION/databases |
| DIR | 64 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/usb/COMPANION/identity |
| DIR | 64 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/usb/COMPANION/keys |
| DIR | 64 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/usb/COMPANION/logs |
| DIR | 64 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/usb/COMPANION/memory |
| DIR | 64 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/usb/COMPANION/models |
| DIR | 96 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/usb/COMPANION/personality |
| DIR | 64 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/usb/COMPANION/recovery |
| DIR | 64 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/usb/COMPANION/sessions |
| DIR | 96 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/usb/COMPANION/settings |
| DIR | 64 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/usb/COMPANION/updates |
| FILE | 6148 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/user_data/backups/.DS_Store |
| DIR | 320 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/user_data/backups/pre_sqlcipher_20260928_053737 |
| FILE | 490 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/user_data/identity/identity.json |
| FILE | 603 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/user_data/keys/keystore.json |
| FILE | 141 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/user_data/sessions/current_session.json |
| FILE | 202 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/user_data/settings/desktop_session.json |
| FILE | 438 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/user_data/settings/hardware_acceptance.json |
| FILE | 6148 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/assets/avatar/originals/.DS_Store |
| FILE | 7821723 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/assets/avatar/originals/Archive.zip |
| FILE | 257985 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/assets/avatar/originals/IMG_2.jpg |
| FILE | 455669 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/deployment/build/THE_HOMIE/Analysis-00.toc |
| FILE | 103401 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/deployment/build/THE_HOMIE/BUNDLE-00.toc |
| FILE | 103401 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/deployment/build/THE_HOMIE/COLLECT-00.toc |
| FILE | 3329 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/deployment/build/THE_HOMIE/EXE-00.toc |
| FILE | 3076 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/deployment/build/THE_HOMIE/PKG-00.toc |
| FILE | 13499054 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/deployment/build/THE_HOMIE/PYZ-00.pyz |
| FILE | 314999 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/deployment/build/THE_HOMIE/PYZ-00.toc |
| FILE | 13722208 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/deployment/build/THE_HOMIE/THE HOMIE |
| FILE | 13531067 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/deployment/build/THE_HOMIE/THE HOMIE.pkg |
| FILE | 1409168 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/deployment/build/THE_HOMIE/base_library.zip |
| DIR | 192 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/deployment/build/THE_HOMIE/localpycs |
| FILE | 54311 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/deployment/build/THE_HOMIE/warn-THE_HOMIE.txt |
| FILE | 2921375 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/deployment/build/THE_HOMIE/xref-THE_HOMIE.html |
| DIR | 96 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/models/speech/faster-whisper-tiny.en/.cache |
| FILE | 2317 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/models/speech/faster-whisper-tiny.en/config.json |
| FILE | 75537502 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/models/speech/faster-whisper-tiny.en/model.bin |
| FILE | 2128466 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/models/speech/faster-whisper-tiny.en/tokenizer.json |
| FILE | 422309 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/models/speech/faster-whisper-tiny.en/vocabulary.txt |
| FILE | 259 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/acceptance/__init__.py |
| FILE | 10482 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/acceptance/hardware.py |
| FILE | 1454 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/acceptance/production.py |
| FILE | 596 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/ai/__init__.py |
| FILE | 1034 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/ai/base.py |
| FILE | 3266 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/ai/benchmark.py |
| FILE | 3227 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/ai/cloud.py |
| FILE | 2102 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/ai/context.py |
| FILE | 2054 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/ai/hardware.py |
| FILE | 3956 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/ai/inference.py |
| FILE | 3555 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/ai/inference_worker.py |
| FILE | 3210 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/ai/model_loader.py |
| FILE | 6936 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/ai/model_registry.py |
| FILE | 6964 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/ai/offline.py |
| FILE | 2373 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/ai/prompt.py |
| FILE | 1124 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/ai/provider_manager.py |
| FILE | 8727 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/ai/supervisor.py |
| FILE | 2946 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/ai/switching.py |
| FILE | 550 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/analytics/__init__.py |
| FILE | 1315 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/analytics/tracker.py |
| FILE | 603 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/avatar/__init__.py |
| FILE | 1663 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/avatar/animation.py |
| FILE | 1708 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/avatar/asset_manager.py |
| FILE | 2844 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/avatar/controller.py |
| FILE | 1235 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/avatar/interaction.py |
| FILE | 4160 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/avatar/overlay.py |
| FILE | 4015 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/avatar/registry.py |
| FILE | 2099 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/avatar/state.py |
| FILE | 557 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/backup/__init__.py |
| FILE | 7926 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/backup/manager.py |
| FILE | 574 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/config/__init__.py |
| FILE | 2552 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/config/defaults.py |
| FILE | 3375 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/config/loader.py |
| FILE | 520 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/conversation/__init__.py |
| FILE | 3285 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/conversation/controller.py |
| FILE | 577 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/core/__init__.py |
| FILE | 9615 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/core/app.py |
| FILE | 9546 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/core/cli.py |
| FILE | 1915 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/core/events.py |
| FILE | 1230 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/core/fsutil.py |
| FILE | 2402 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/core/paths.py |
| FILE | 2180 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/core/storage_lock.py |
| FILE | 567 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/database/__init__.py |
| FILE | 9807 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/database/manager.py |
| FILE | 7141 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/database/schema.py |
| FILE | 558 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/deployment/__init__.py |
| FILE | 1355 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/deployment/release.py |
| FILE | 454 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/desktop/__init__.py |
| FILE | 20797 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/desktop/application.py |
| FILE | 877 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/desktop/rendering.py |
| FILE | 575 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/installer/__init__.py |
| FILE | 5811 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/installer/first_run.py |
| FILE | 2878 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/installer/installer.py |
| FILE | 558 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/integrations/__init__.py |
| FILE | 14081 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/integrations/registry.py |
| FILE | 207 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/knowledge/__init__.py |
| FILE | 9630 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/knowledge/ingestor.py |
| FILE | 564 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/logging/__init__.py |
| FILE | 2867 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/logging/setup.py |
| FILE | 604 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/memory/__init__.py |
| FILE | 2509 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/memory/conversation.py |
| FILE | 2862 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/memory/knowledge.py |
| FILE | 10749 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/memory/long_term.py |
| FILE | 2803 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/memory/manager.py |
| FILE | 1998 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/memory/project.py |
| FILE | 2365 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/memory/recovery.py |
| FILE | 1780 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/memory/search.py |
| FILE | 15515 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/memory/semantic.py |
| FILE | 1350 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/memory/short_term.py |
| FILE | 557 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/monitoring/__init__.py |
| FILE | 4112 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/monitoring/health.py |
| FILE | 550 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/notifications/__init__.py |
| FILE | 5180 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/notifications/notifier.py |
| FILE | 556 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/personality/__init__.py |
| FILE | 898 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/personality/loader.py |
| FILE | 566 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/plugins/__init__.py |
| FILE | 4615 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/plugins/base.py |
| FILE | 8367 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/plugins/manager.py |
| FILE | 583 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/recovery/__init__.py |
| FILE | 1662 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/recovery/manager.py |
| FILE | 585 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/security/__init__.py |
| FILE | 1641 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/security/encryption.py |
| FILE | 3057 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/security/identity.py |
| FILE | 2300 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/security/integrity.py |
| FILE | 4890 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/security/key_manager.py |
| FILE | 7466 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/security/secret_store.py |
| FILE | 1746 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/security/secure_storage.py |
| FILE | 14171 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/security/sqlcipher.py |
| FILE | 570 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/speech/__init__.py |
| FILE | 1463 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/speech/stt.py |
| FILE | 6278 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/speech/tts.py |
| FILE | 563 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/telemetry/__init__.py |
| FILE | 1310 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/telemetry/collector.py |
| FILE | 567 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/updater/__init__.py |
| FILE | 3337 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/updater/updater.py |
| FILE | 618 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/usb/__init__.py |
| FILE | 2137 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/usb/detector.py |
| FILE | 2075 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/usb/monitor.py |
| FILE | 1832 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/usb/provisioner.py |
| FILE | 1957 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/usb/session_recovery.py |
| FILE | 2461 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/usb/sync.py |
| FILE | 2465 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/usb/validator.py |
| FILE | 595 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/voice/__init__.py |
| FILE | 8914 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/voice/pipeline.py |
| FILE | 1818 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/voice/recorder.py |
| FILE | 1106 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/voice/vad.py |
| FILE | 9067 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/src/companion/voice/wakeword.py |
| FILE | 20480 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/usb/COMPANION/databases/backups.db |
| FILE | 28672 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/usb/COMPANION/databases/conversations.db |
| FILE | 28672 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/usb/COMPANION/databases/knowledge.db |
| FILE | 36864 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/usb/COMPANION/databases/memory.db |
| FILE | 32768 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/usb/COMPANION/databases/projects.db |
| FILE | 32768 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/usb/COMPANION/databases/settings.db |
| FILE | 24576 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/usb/COMPANION/databases/telemetry.db |
| FILE | 28672 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/usb/COMPANION/databases/users.db |
| FILE | 233 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/usb/COMPANION/personality/personality.json |
| FILE | 415 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/usb/COMPANION/settings/settings.json |
| FILE | 20480 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/user_data/backups/pre_sqlcipher_20260928_053737/backups.db |
| FILE | 28672 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/user_data/backups/pre_sqlcipher_20260928_053737/conversations.db |
| FILE | 28672 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/user_data/backups/pre_sqlcipher_20260928_053737/knowledge.db |
| FILE | 45056 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/user_data/backups/pre_sqlcipher_20260928_053737/memory.db |
| FILE | 32768 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/user_data/backups/pre_sqlcipher_20260928_053737/projects.db |
| FILE | 32768 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/user_data/backups/pre_sqlcipher_20260928_053737/settings.db |
| FILE | 24576 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/user_data/backups/pre_sqlcipher_20260928_053737/telemetry.db |
| FILE | 28672 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/user_data/backups/pre_sqlcipher_20260928_053737/users.db |
| FILE | 4930 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/deployment/build/THE_HOMIE/localpycs/pyimod01_archive.pyc |
| FILE | 31802 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/deployment/build/THE_HOMIE/localpycs/pyimod02_importers.pyc |
| FILE | 6450 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/deployment/build/THE_HOMIE/localpycs/pyimod03_ctypes.pyc |
| FILE | 305 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/deployment/build/THE_HOMIE/localpycs/struct.pyc |
| DIR | 192 | /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/ai_companion_platform/models/speech/faster-whisper-tiny.en/.cache/huggingface |
