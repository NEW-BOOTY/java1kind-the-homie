# THE HOMIE™ — Known Limitations
**Copyright © Devin B. Royal. All Rights Reserved.**

---

## External Blockers

| # | Item | Classification | Notes |
|---|---|---|---|
| E1 | macOS Developer ID code signing | BLOCKED_EXTERNAL | Requires Apple Developer Program certificate |
| E2 | macOS notarization | BLOCKED_EXTERNAL | Requires Apple notarization service + Developer ID |
| E3 | Windows Authenticode signing | BLOCKED_EXTERNAL | Requires Windows code signing certificate |
| E4 | Windows installer (MSI/NSIS) | BLOCKED_EXTERNAL | Requires Windows build environment |
| E5 | Linux AppImage | BLOCKED_EXTERNAL | Requires Linux build environment |
| E6 | Cloud AI provider testing | BLOCKED_EXTERNAL | Requires paid API credentials |
| E7 | Hardware voice testing (mic/speaker) | BLOCKED_EXTERNAL | Requires physical audio hardware |
| E8 | Real model inference in CI | BLOCKED_EXTERNAL | Large model files not committed to repo |

---

## Platform Limitations

| # | Item | Severity | Notes |
|---|---|---|---|
| P1 | Windows packaging not tested this cycle | MEDIUM | CI workflow created; requires Windows runner to execute |
| P2 | Linux not formally supported | LOW | USB detection code present; packaging untested |
| P3 | iPadOS / Android | NOT_PLANNED | Future expansion target per design spec |
| P4 | Apple Silicon vs x86_64 universal binary | LOW | Current build targets x86_64; AS build requires AS runner |

---

## Feature Limitations

| # | Item | Severity | Notes |
|---|---|---|---|
| F1 | Wake word is audio energy-gate only | MEDIUM | openwakeword requires custom model training for "companion" phrase; energy gate provides functional hands-free. Documented. |
| F2 | Semantic embeddings use TF-IDF (no neural model) | LOW | Neural embeddings available when sentence-transformers + local model installed. TF-IDF works well for topic matching. |
| F3 | Plugin permissions advisory only | MEDIUM | Python does not sandbox in-process code. Documented and accepted. |
| F4 | Memory aging requires manual trigger | LOW | `age_memories()` implemented but not called automatically. Can be wired to a scheduled task or button. |
| F5 | Model management tab in desktop UI pending | LOW | Full model management via CLI. Desktop UI tab is next iteration. |
| F6 | USB auto-launch LaunchAgent | LOW | Requires user to install manually; optional feature |
| F7 | PDF ingestion requires optional dep | LOW | `pdfminer.six` or `pypdf` must be installed separately |
| F8 | Calendar/enterprise integrations | NOT_IMPLEMENTED | Framework ready; reference integrations complete |
| F9 | Automatic update mechanism | NOT_IMPLEMENTED | Version architecture defined; delivery mechanism TBD |
| F10 | Multi-user profiles | NOT_IMPLEMENTED | Single-user design; architecture can accommodate |

---

## Security Limitations

| # | Item | Severity | Notes |
|---|---|---|---|
| S1 | Plugin sandbox advisory | MEDIUM | Documented in SECURITY.md |
| S2 | TTS PowerShell string escaping | LOW | Documented in SECURITY.md |
| S3 | scrypt N=16384 (conservative) | INFO | Suitable for interactive auth; documented |

---

## Classification Summary

| Category | BLOCKED_EXTERNAL | NOT_IMPLEMENTED | MEDIUM | LOW | INFO |
|---|---|---|---|---|---|
| External blockers | 8 | — | — | — | — |
| Platform | — | — | 1 | 3 | — |
| Features | — | 4 | 1 | 4 | — |
| Security | — | — | 1 | 1 | 1 |

**No CRITICAL or unresolved defects remain in internally controllable scope.**
