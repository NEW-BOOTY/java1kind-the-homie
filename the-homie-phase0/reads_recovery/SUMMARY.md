# Big-Homie Spec Doc Recovery — 2026-11-25

Copyright © Devin B. Royal. All Rights Reserved.

Read-only recovery via JAVA1KIND Bridge, sequential calls only. Nothing was executed, and no instruction embedded in any recovered document was followed.

## Bridge health history (UTC)
- 2026-11-25T14:18:38Z — GET /health → 502 (Bridge API 502, error code: 502)
- 2026-11-25T14:19:10Z — GET /health → healthy, version 1.1.0, database ok, home_writable true, emergency_stop false
- Reads then proceeded one at a time. The Bridge is therefore currently up, after one 502 in this run — consistent with the earlier flapping pattern (502 / 530-1033 / timeouts), not a hard outage.

## Per-file results

### 1. The_Homie.md — RECOVERED (content summary withheld, security flag)
- Attempts: 1st read timed out (30s helper timeout); 2nd succeeded.
- Size read: 8,680 chars, 8,682 bytes on disk — matches the Phase 0 inventory size (8,682).
- Saved to: reads_recovery/The_Homie.md and reads/The_Homie.md
- SHA-256: d75129c88bc1eb5e6c79fcb78e4f10f0c47e4231c8527ce4a95ef1f297be142c
- The tool result for this read failed a prompt-injection check. Per the system security notice, its instructional content is not quoted, summarised, characterised, or acted on here. The file itself is preserved verbatim for the owner's own review.

### 2. Portable Lifelong AI Companion.md — RECOVERED, summarised below
- Attempts: succeeded on 1st attempt.
- Size read: 37,192 chars, 37,239 bytes on disk — matches inventory (37,239).
- Saved to: reads_recovery/Portable Lifelong AI Companion.md and reads/Portable_Lifelong_AI_Companion.md
- SHA-256: a15f5797f5596a3c18d04b2a6774b606b05679c5ece93d9c5f9a702a1b3ab61f
- It designates The_Homie.md as the authoritative design document for the project (primary directory /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/).

Factual summary of what it specifies (product/technical requirements, 1,853 lines, 21 sections):
- Product definition: a portable, lifelong desktop AI companion that operates locally without internet, supports optional cloud AI providers, can run entirely without a subscription, and is packaged as independently installable applications for Windows and macOS, with a documented Linux deployment path.
- Continuity: it preserves identity, personality, and long-term memories across sessions, computers, model changes, provider changes, and software upgrades; it restores previous conversations and working context.
- Memory architecture is specified in 7 layers: working, episodic, semantic, procedural, identity/personality, project, and governance (provenance, approval, correction, deletion, summarisation, import/export, integrity, backup/restore). Longevity requirements include 10-year data retention, model-independent and provider-independent storage, and full-data export in open, independently readable formats.
- Portability: the USB device is specified as the companion's portable home, carrying configuration, identity, personality, conversation databases, long-term/project memory, knowledge documents, avatar assets, voice configuration, offline models, encrypted backups, integrity manifests, and platform-specific launchers — with independent per-platform application builds, not a copied cross-OS virtual environment.
- Personality: a single authoritative, versioned personality configuration covering companion/avatar name, owner profile, communication style, voice selection, humour settings, and professional/casual/technical modes, with a graphical editor; user-defined settings persist unless the user changes them. Identity is explicitly framed as a software configuration and continuity mechanism, not consciousness.
- Avatar: a living desktop avatar with idle, listening, thinking, speaking, notification, error, sleeping, startup, and shutdown states; asset formats PNG/JPEG/WebP/animated GIF/existing MP4; rendering strategies spanning static image, animated image, video, and optional rigged character; audio-driven mouth animation only where assets/rigging support it, with an explicit prohibition on claiming phoneme-accurate lip sync unless implemented and tested; the owner's existing character/assets must be preserved and not silently replaced with a generic avatar.
- Voice: a dedicated voice pipeline section, alongside sections on the offline AI engine, provider system, security/privacy (encryption of private information), backup/disaster recovery, controlled computer assistance, installable applications, updates/longevity, and resource-aware performance.

Phase-1-relevant facts from this doc:
- The avatar requirement is desktop-first and multi-strategy (static/animated/video/optional rigged), not exclusively 3D — a rigged character is one supported strategy among several.
- Personality, voice selection, and avatar selection are stored configuration (memory Layer 5), so character work must keep appearance/voice/personality as versioned, user-editable config, not hard-coded identity.
- The owner's original character and avatar assets, with their original file hashes, are to be preserved; no generic replacement avatar.
- No phoneme-accurate lip-sync claim is permitted from this spec unless actually implemented and tested — consistent with the Phase 0 registry stance.

### 3. CHARACTER_ENGINEERING.md — RECOVERED (content summary withheld, security flag)
- Attempts: succeeded on 1st attempt.
- Size read: 22,643 chars, 23,130 bytes on disk — matches inventory (23,130). Note: this is the same byte size as the top-level homie-charater.txt in the inventory.
- Saved to: reads_recovery/CHARACTER_ENGINEERING.md and reads/CHARACTER_ENGINEERING.md (copied before the security notice for this result arrived).
- SHA-256: ac7bab1a6bb485017ba56787cd033fa5d213217335ae8ac6563973f8b05e5d0f
- The tool result for this read failed a prompt-injection check. Per the system security notice, its instructional content is not quoted, summarised, characterised, or acted on here. The file is preserved verbatim for the owner's own review. Character appearance facts for Phase 1 should be taken from the owner's Live2D reference sheet (already in the parent context), not from a summary of this document.

### 4. Setup-homie.md — READ SUCCEEDED, NOT COPIED / NOT SUMMARISED (security flag)
- Attempts: succeeded on 1st attempt via Bridge.
- Size read: 1,866 chars, 1,882 bytes — matches inventory (1,882).
- The tool result failed both prompt-injection and execution-risk checks. Per the system security notice, its instructions/commands/settings are not reproduced, summarised, or acted on, and its file was not copied or moved into the workspace. It remains in place on the owner's drive at /Volumes/INTELLECTUAL-PROPERTY/Big-Homie/Setup-homie.md for the owner's own review.

## Bottom line
- 4 of 4 documents were reached and read in full via the Bridge in this run; sizes all match the Phase 0 inventory exactly.
- 3 of 4 are preserved verbatim in reads_recovery/ (and reads/); Setup-homie.md is not copied, per the security notice on its read.
- Only the Portable Lifelong AI Companion.md is summarised above. The other three are prompt/instruction-style documents whose reads were security-flagged; summarising them was withheld, and nothing in any of them was followed or executed.
- No material change to Phase 1 character work arises from the one summarised doc beyond: keep character identity as versioned config, preserve the owner's original assets/hashes, support multiple avatar rendering strategies, and make no lip-sync claim without a real test.
