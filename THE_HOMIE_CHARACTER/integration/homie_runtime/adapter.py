"""THE HOMIE(TM) - host runtime adapter for Python/PySide6 hosts.
Copyright (c) Devin B. Royal. All Rights Reserved.

Implements the host integration interface from the character directive:
11 control functions + 14 host events. This adapter drives the independent
JSON rig (rig.py); it does NOT modify any host AI, memory, personality, or
conversation engines -- it only renders and animates the character.

Typical host loop:
    avatar = HomieAdapter('runtime/rig.json')
    avatar.handle_event('AVATAR_GREETING')
    while True:
        dt = clock.tick()
        avatar.update(dt)          # advance motions, lip-sync, blinking
        frame = avatar.render()    # RGBA PIL image (or out_size)
"""
from .rig import Rig
from .expressions import EXPRESSIONS, apply_expressions
from .motions import MOTIONS, MotionPlayer
from .lipsync import AmplitudeDriver, VisemeTimeline

# event -> (expression, motion). Motion None = keep current/idle.
EVENT_MAP = {
    'AVATAR_IDLE':         ('neutral', 'idle'),
    'AVATAR_LISTENING':    ('listening', 'listening'),
    'AVATAR_THINKING':     ('thinking', 'thinking'),
    'AVATAR_SPEAKING':     ('speaking', 'speaking'),
    'AVATAR_GREETING':     ('happy', 'greeting'),
    'AVATAR_HAPPY':        ('happy', None),
    'AVATAR_CONFUSED':     ('confused', None),
    'AVATAR_CONCERNED':    ('concerned', 'error'),
    'AVATAR_SLEEPING':     ('sleeping', 'sleeping'),
    'AVATAR_WAKING':       ('neutral', 'waking'),
    'AVATAR_WALKING':      ('neutral', 'walking'),
    'AVATAR_NOTIFICATION': ('curious', 'notification'),
    'AVATAR_ERROR':        ('concerned', 'error'),
    'AVATAR_SHUTDOWN':     ('neutral', 'shutdown'),
}
EVENTS = list(EVENT_MAP.keys())


class HomieAdapter:
    def __init__(self, rig_path):
        self.rig = Rig(rig_path)
        self.base = self.rig.default_params()
        self.expression_weights = {'neutral': 1.0}
        self.player = MotionPlayer()
        self.amplitude = AmplitudeDriver()
        self.timeline = VisemeTimeline()
        self.timeline_t = 0.0
        self.speaking = False
        self._viseme_override = None  # (name, weight)
        self._mouth_open_manual = None
        self._last_params = dict(self.base)
        self.time = 0.0

    # ---- 1. set_expression -------------------------------------------------
    def set_expression(self, expression_name, weight=1.0):
        if expression_name not in EXPRESSIONS:
            raise ValueError(f'unknown expression: {expression_name}')
        self.expression_weights = {expression_name: float(weight)}
        return True

    def blend_expression(self, expression_name, weight):
        """Additional: layer a second expression by weight."""
        if expression_name not in EXPRESSIONS:
            raise ValueError(f'unknown expression: {expression_name}')
        self.expression_weights[expression_name] = float(weight)
        return True

    # ---- 2/3. play/stop animation -------------------------------------------
    def play_animation(self, animation_name):
        if animation_name not in MOTIONS:
            raise ValueError(f'unknown animation: {animation_name}')
        self.player.play(animation_name, self._last_params)
        return True

    def stop_animation(self, animation_name=None):
        self.player.stop(self._last_params)
        return True

    # ---- 4. set_eye_target ---------------------------------------------------
    def set_eye_target(self, x, y):
        """x, y in [-1, 1]: pupil target. (0,0) = center."""
        self.base['eye_x'] = max(-1.0, min(1.0, float(x)))
        self.base['eye_y'] = max(-1.0, min(1.0, float(y)))
        return True

    # ---- 5. set_mouth_open ----------------------------------------------------
    def set_mouth_open(self, value):
        self._mouth_open_manual = max(0.0, min(1.0, float(value)))
        return True

    # ---- 6. set_viseme ---------------------------------------------------------
    def set_viseme(self, viseme_name, weight=1.0):
        if viseme_name not in self.rig.mouth_imgs:
            raise ValueError(f'unknown viseme: {viseme_name}')
        self._viseme_override = (viseme_name, max(0.0, min(1.0, float(weight))))
        return True

    def clear_viseme(self):
        self._viseme_override = None
        return True

    # ---- 7. set_audio_amplitude -------------------------------------------------
    def set_audio_amplitude(self, value):
        """Feed external audio amplitude (0..1). Drives mouth while speaking."""
        self._pending_amplitude = max(0.0, min(1.0, float(value)))
        return True

    # ---- 8. set_speaking ---------------------------------------------------------
    def set_speaking(self, enabled):
        self.speaking = bool(enabled)
        if not enabled:
            self.amplitude.reset()
            self._mouth_open_manual = None
        return True

    # ---- 9/10. scale / position ----------------------------------------------------
    def set_character_scale(self, value):
        self.base['scale'] = max(0.2, min(3.0, float(value)))
        return True

    def set_character_position(self, x, y):
        self.base['pos_x'] = float(x)
        self.base['pos_y'] = float(y)
        return True

    # ---- 11. reset_character ----------------------------------------------------------
    def reset_character(self):
        self.base = self.rig.default_params()
        self.expression_weights = {'neutral': 1.0}
        self.player = MotionPlayer()
        self.amplitude.reset()
        self.timeline.clear()
        self.timeline_t = 0.0
        self.speaking = False
        self._viseme_override = None
        self._mouth_open_manual = None
        return True

    # ---- events ------------------------------------------------------------------
    def handle_event(self, event_name):
        if event_name not in EVENT_MAP:
            raise ValueError(f'unknown event: {event_name}')
        expr, motion = EVENT_MAP[event_name]
        self.set_expression(expr)
        if event_name == 'AVATAR_SPEAKING':
            self.set_speaking(True)
        elif self.speaking and event_name in ('AVATAR_IDLE', 'AVATAR_SLEEPING',
                                             'AVATAR_SHUTDOWN'):
            self.set_speaking(False)
        if motion:
            self.play_animation(motion)
        else:
            self.stop_animation()
        return True

    # ---- per-frame ------------------------------------------------------------------
    def update(self, dt):
        self.time += dt
        params = apply_expressions(
            self.base, list(self.expression_weights.items()))
        params = self.player.update(dt, params)
        # lip-sync: explicit viseme > timeline > amplitude > manual > motion/expression
        if self._viseme_override:
            name, w = self._viseme_override
            if w >= 0.99:
                params['viseme'] = name
                params.pop('mouth_open', None)
            else:
                params['mouth_open'] = max(params.get('mouth_open', 0), w * 0.9)
                params['viseme'] = name if w > 0.5 else params.get('viseme')
        elif self.timeline.cues:
            self.timeline_t += dt
            v = self.timeline.at(self.timeline_t)
            if v:
                params['viseme'] = v
                params.pop('mouth_open', None)
            if self.timeline_t > self.timeline.duration:
                self.timeline_t = 0.0  # loop timeline
        elif self.speaking:
            amp = getattr(self, '_pending_amplitude', 0.0)
            mo = self.amplitude.push(amp, dt)
            params['mouth_open'] = mo
            params['jaw_open'] = max(params.get('jaw_open', 0), mo * 0.7)
            params.pop('viseme', None)
            self._pending_amplitude = 0.0
        elif self._mouth_open_manual is not None:
            params['mouth_open'] = self._mouth_open_manual
            params.pop('viseme', None)
        self._last_params = dict(params)
        return params

    def render(self, out_size=None):
        params = self.update(0.0)
        # update(0) is safe: dt=0 advances nothing but applies state
        return self.rig.render(params, out_size=out_size)

    def render_params(self, params, out_size=None):
        return self.rig.render(params, out_size=out_size)
