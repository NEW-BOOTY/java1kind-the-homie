# Integration Guide — THE HOMIE™ in your Python/PySide6 app

Copyright © Devin B. Royal. All Rights Reserved.

This adapter targets the **existing** Python/PySide6 THE HOMIE™ desktop
application. It does not rewrite, wrap, or interfere with the host's AI,
memory, personality, or conversation engines. It only renders the character
and exposes animation control.

## Install

```bash
pip install Pillow numpy PySide6
# copy integration/homie_runtime/ and runtime/ into your project
```

## Minimal host wiring

```python
from homie_runtime.adapter import HomieAdapter
from homie_widget import HomieWidget

class HostApp:
    def __init__(self):
        self.avatar = HomieAdapter('runtime/rig.json')
        self.avatar_widget = HomieWidget(self.avatar, target_height=420)
        self.avatar_widget.show()

    # call these from YOUR existing logic:
    def on_user_starts_talking(self):
        self.avatar.handle_event('AVATAR_LISTENING')

    def on_agent_starts_reply(self):
        self.avatar.handle_event('AVATAR_SPEAKING')

    def on_agent_audio(self, amplitude_0_1: float):
        # feed from your audio pipeline each frame/chunk
        self.avatar.set_audio_amplitude(amplitude_0_1)

    def on_agent_done(self):
        self.avatar.handle_event('AVATAR_IDLE')

    def on_notification(self):
        self.avatar.handle_event('AVATAR_NOTIFICATION')
```

The widget runs its own 30 fps `QTimer`; call `widget.pause()` when hidden
to save CPU.

## API reference (11 functions)

| Function | Effect |
|---|---|
| `set_expression(name, weight=1.0)` | 15 names: neutral happy excited surprised confused thinking concerned serious confident laughing sad curious listening speaking sleeping |
| `play_animation(name)` / `stop_animation(name)` | 15 motions: idle greeting listening thinking speaking laughing walking waving celebration sleeping waking notification error startup shutdown |
| `set_eye_target(x, y)` | pupil target, −1..1 |
| `set_mouth_open(v)` | manual 0..1 mouth (amplitude path uses `set_audio_amplitude` instead) |
| `set_viseme(name, weight)` | 12 visemes: closed A E I O U MBP FV L wide_smile open rounded |
| `set_audio_amplitude(v)` | external audio envelope 0..1; drives mouth while speaking |
| `set_speaking(bool)` | enables/disables amplitude-driven speech |
| `set_character_scale(v)` | 0.2..3.0 |
| `set_character_position(x, y)` | canvas px offset |
| `reset_character()` | back to neutral/idle |

Plus `blend_expression(name, weight)` (layer two expressions) and
`clear_viseme()`.

## Events (14)

`AVATAR_IDLE LISTENING THINKING SPEAKING GREETING HAPPY CONFUSED CONCERNED
SLEEPING WAKING WALKING NOTIFICATION ERROR SHUTDOWN` → `handle_event(name)`.

Each event sets a matching expression and (where applicable) starts a motion.
`AVATAR_SPEAKING` also enables the amplitude driver; `IDLE/SLEEPING/SHUTDOWN`
disable it.

## Lip-sync paths (in order of accuracy)

1. **Rhubarb timeline** (phoneme-accurate): process speech audio with Rhubarb
   Lip Sync externally, load via `VisemeTimeline.from_rhubarb_json()`, assign
   to `adapter.timeline`. Tested with real TTS speech (see
   `runtime/lipsync_test_cues.json`, 18 cues / 3.56 s).
2. **Amplitude** (open/close only): `set_speaking(True)` +
   `set_audio_amplitude(v)` each frame. Honest about limits: no phonemes.
3. **Manual**: `set_viseme(name, weight)` / `set_mouth_open(v)`.

## Performance notes

- Widget renders at widget size (default 420 px tall). On this VM, Pillow
  renders 360×800 at ~9 fps; a MacBook Air (Intel, 8 GB) should comfortably
  exceed 30 fps at these sizes — **measure on the target machine**.
- Pause the widget timer when hidden (`widget.pause()`).
- The offscreen renderer is single-threaded; one adapter per widget.

## Mapping to Live2D later

`runtime/rig.json` documents every pivot/hierarchy needed to reproduce the
rig in Cubism. `RIGGING_BLOCKER_AND_FALLBACK.md` gives the import recipe.
