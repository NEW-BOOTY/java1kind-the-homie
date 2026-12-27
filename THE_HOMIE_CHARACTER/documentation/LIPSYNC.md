# Lip Sync

Copyright © Devin B. Royal. All Rights Reserved.

## Mouth set (12)

`closed rest, A, E, I, O, U, M/B/P, F/V, L, wide smile, open, rounded`
(`runtime/textures/mouths/`, provenance in `visemes.json`).

Built from the hero's closed mouth + per-viseme dark-cavity ellipse.
No warp seams. Teeth omitted (source crops ~65 px; extraction unreliable —
disclosed, not faked).

## Driver 1 — amplitude (tested)

`set_speaking(True)` + `set_audio_amplitude(v)` per frame → smoothed
`mouth_open` (closed↔open crossfade) + `jaw_open` follow.
**This is amplitude-based, not phoneme-accurate.** The demo's narration
states this.

## Driver 2 — viseme timeline (tested with real speech)

`VisemeTimeline.from_rhubarb_json()` loads Rhubarb Lip Sync JSON
(`mouthCues`) and maps its 9 codes to our 12 visemes
(`lipsync.py::RHUBARB_MAP`).

**Real test executed**: TTS speech ("Yo, what's good? It's THE HOMIE, here
to build with you.", 3.56 s, 24 kHz mono) → Rhubarb 1.13.0 → 18 cues →
timeline drove the rig in the demo (18–24 s segment). Cue file shipped:
`runtime/lipsync_test_cues.json`.

Notes:
- The test speech is synthetic (TTS), not Devin's voice — disclosed.
- No STT/TTS services were built; existing TTS and Rhubarb binaries were used
  as tools. Rhubarb binary is NOT bundled (BSD-3-Clause; fetch upstream).
- For production, replace with the host's real microphone/TTS audio path.

## Driver 3 — manual

`set_viseme(name, weight)` / `set_mouth_open(v)` for scripted control.

## Blinking/speech coexistence

Blink (lids), eye tracking, head/body motion, and breathing all run during
speech; the rig returns to idle when speaking stops.
