"""THE HOMIE(TM) - 15 externally triggerable motion timelines.
Copyright (c) Devin B. Royal. All Rights Reserved.

Each motion: duration (s), loop flag, tracks {param: [[t, value], ...]}.
Values interpolate with smoothstep between keys. A MotionPlayer (below)
layers motions over expressions and handles crossfade transitions.
"""
import math

MOTIONS = {
    'idle': {
        'duration': 4.0, 'loop': True,
        'tracks': {
            'breath': [[0, 0], [1, 1], [2, 0], [3, 1], [4, 0]],
            'blink': [[0, 0], [1.7, 0], [1.82, 1], [1.94, 0],
                      [3.4, 0], [3.52, 1], [3.64, 0], [4, 0]],
            'head_z': [[0, 0], [2, 0.06], [4, 0]],
            'head_y': [[0, 0], [2, 0.05], [4, 0]],
            'torso_x': [[0, 0], [2, 0.04], [4, 0]],
            'shoulder_L': [[0, 0], [2, 0.03], [4, 0]],
            'shoulder_R': [[0, 0], [2, 0.03], [4, 0]],
        }},
    'greeting': {
        'duration': 2.6, 'loop': False,
        'expression': 'happy',
        'tracks': {
            'shoulder_R': [[0, 0], [0.4, 0.95], [2.2, 0.95], [2.6, 0]],
            'elbow_R': [[0, 0.08], [0.4, 0.25], [2.2, 0.25], [2.6, 0.08]],
            'wrist_R': [[0, 0], [0.5, 0.5], [0.8, -0.5], [1.1, 0.5],
                        [1.4, -0.5], [1.7, 0.5], [2.0, -0.3], [2.3, 0]],
            'head_z': [[0, 0], [0.4, 0.12], [2.2, 0.12], [2.6, 0]],
            'smile': [[0, 0], [0.4, 0.9], [2.2, 0.9], [2.6, 0]],
        }},
    'listening': {
        'duration': 3.0, 'loop': True,
        'expression': 'listening',
        'tracks': {
            'head_z': [[0, 0.12], [1.5, 0.2], [3, 0.12]],
            'head_x': [[0, -0.08], [1.5, -0.14], [3, -0.08]],
            'brow_L_y': [[0, 0.2], [1.5, 0.3], [3, 0.2]],
            'blink': [[0, 0], [1.2, 0], [1.3, 1], [1.4, 0], [3, 0]],
            'breath': [[0, 0], [1.5, 0.6], [3, 0]],
        }},
    'thinking': {
        'duration': 3.2, 'loop': False,
        'expression': 'thinking',
        'tracks': {
            # right hand to chin: shoulder raises inward, elbow bends deep
            'shoulder_R': [[0, 0], [0.6, 0.42], [2.6, 0.42], [3.2, 0]],
            'elbow_R': [[0, 0.08], [0.6, 1.0], [2.6, 1.0], [3.2, 0.08]],
            'wrist_R': [[0, 0], [0.6, -0.3], [2.6, -0.3], [3.2, 0]],
            'head_z': [[0, 0], [0.6, -0.14], [2.6, -0.14], [3.2, 0]],
            'eye_x': [[0, 0], [0.6, -0.45], [2.6, -0.45], [3.2, 0]],
            'blink': [[0, 0], [1.5, 0], [1.6, 1], [1.7, 0], [3.2, 0]],
        }},
    'speaking': {
        'duration': 2.0, 'loop': True,
        'expression': 'speaking',
        'tracks': {
            # gestures; mouth driven live by amplitude/viseme at runtime
            'shoulder_R': [[0, 0.1], [0.5, 0.35], [1.0, 0.15], [1.5, 0.4], [2, 0.1]],
            'elbow_R': [[0, 0.3], [1.0, 0.5], [2, 0.3]],
            'shoulder_L': [[0, 0.1], [0.7, 0.3], [1.3, 0.12], [2, 0.1]],
            'head_z': [[0, 0], [0.5, 0.06], [1.0, -0.05], [1.5, 0.05], [2, 0]],
            'head_y': [[0, 0], [1.0, -0.06], [2, 0]],
            'jaw_open': [[0, 0.25], [2, 0.25]],
        }},
    'laughing': {
        'duration': 2.4, 'loop': False,
        'expression': 'laughing',
        'tracks': {
            'torso_x': [[0, 0], [0.3, 0.12], [0.6, -0.1], [0.9, 0.12],
                       [1.2, -0.1], [1.5, 0.12], [1.8, 0], [2.4, 0]],
            'head_y': [[0, 0], [0.4, -0.25], [2.0, -0.25], [2.4, 0]],
            'shoulder_L': [[0, 0], [0.4, 0.3], [2.0, 0.3], [2.4, 0]],
            'shoulder_R': [[0, 0], [0.4, 0.3], [2.0, 0.3], [2.4, 0]],
            'jaw_open': [[0, 0], [0.3, 0.75], [2.0, 0.75], [2.4, 0]],
            'smile': [[0, 0], [0.3, 1], [2.0, 1], [2.4, 0]],
        }},
    'walking': {
        'duration': 1.2, 'loop': True,
        'tracks': {
            # legs alternate; arms counter-swing
            'thigh_L': [[0, 0], [0.3, 0.5], [0.6, 0], [0.9, -0.4], [1.2, 0]],
            'thigh_R': [[0, 0], [0.3, -0.4], [0.6, 0], [0.9, 0.5], [1.2, 0]],
            'knee_L': [[0, 0.1], [0.3, 0.1], [0.6, 0.55], [0.9, 0.15], [1.2, 0.1]],
            'knee_R': [[0, 0.1], [0.3, 0.55], [0.6, 0.15], [0.9, 0.1], [1.2, 0.1]],
            'shoulder_L': [[0, 0], [0.3, -0.3], [0.6, 0], [0.9, 0.3], [1.2, 0]],
            'shoulder_R': [[0, 0], [0.3, 0.3], [0.6, 0], [0.9, -0.3], [1.2, 0]],
            'elbow_L': [[0, 0.15], [1.2, 0.15]],
            'elbow_R': [[0, 0.15], [1.2, 0.15]],
            'hip_sway': [[0, 0], [0.3, 0.25], [0.6, 0], [0.9, -0.25], [1.2, 0]],
            'torso_x': [[0, 0], [0.6, 0.05], [1.2, 0]],
            'head_y': [[0, 0], [0.3, 0.03], [0.6, 0], [0.9, 0.03], [1.2, 0]],
        }},
    'waving': {
        'duration': 2.0, 'loop': True,
        'expression': 'happy',
        'tracks': {
            'shoulder_R': [[0, 0.95], [2, 0.95]],
            'elbow_R': [[0, 0.2], [2, 0.2]],
            'wrist_R': [[0, 0.6], [0.25, -0.6], [0.5, 0.6], [0.75, -0.6],
                        [1.0, 0.6], [1.25, -0.6], [1.5, 0.6], [1.75, -0.6], [2, 0.6]],
            'head_z': [[0, 0.1], [1, 0.14], [2, 0.1]],
            'smile': [[0, 0.85], [2, 0.85]],
        }},
    'celebration': {
        'duration': 2.2, 'loop': False,
        'expression': 'excited',
        'tracks': {
            'shoulder_L': [[0, 0], [0.4, 1.0], [1.8, 1.0], [2.2, 0]],
            'shoulder_R': [[0, 0], [0.4, 1.0], [1.8, 1.0], [2.2, 0]],
            'elbow_L': [[0, 0.08], [0.4, 0.15], [1.8, 0.15], [2.2, 0.08]],
            'elbow_R': [[0, 0.08], [0.4, 0.15], [1.8, 0.15], [2.2, 0.08]],
            'pos_y': [[0, 0], [0.4, -40], [0.7, 0], [1.0, -40], [1.3, 0],
                      [1.8, 0], [2.2, 0]],
            'head_y': [[0, 0], [0.4, -0.2], [1.8, -0.2], [2.2, 0]],
            'smile': [[0, 0], [0.4, 1], [1.8, 1], [2.2, 0]],
        }},
    'sleeping': {
        'duration': 6.0, 'loop': True,
        'expression': 'sleeping',
        'tracks': {
            'breath': [[0, 0.3], [1.5, 1], [3, 0.3], [4.5, 1], [6, 0.3]],
            'blink': [[0, 1], [6, 1]],
            'head_y': [[0, 0.25], [3, 0.32], [6, 0.25]],
            'head_z': [[0, 0.08], [3, 0.12], [6, 0.08]],
            'shoulder_L': [[0, 0], [6, 0]],
        }},
    'waking': {
        'duration': 2.8, 'loop': False,
        'tracks': {
            # stretch: both arms up, head up, big blink
            'shoulder_L': [[0, 0], [0.7, 1.0], [2.0, 1.0], [2.8, 0]],
            'shoulder_R': [[0, 0], [0.7, 1.0], [2.0, 1.0], [2.8, 0]],
            'head_y': [[0, 0.25], [0.7, -0.2], [2.0, -0.2], [2.8, 0]],
            'blink': [[0, 1], [0.5, 1], [0.7, 0], [2.8, 0]],
            'breath': [[0, 0.5], [0.7, 1], [2.0, 1], [2.8, 0]],
            'torso_x': [[0, 0], [0.7, -0.08], [2.0, -0.08], [2.8, 0]],
        }},
    'notification': {
        'duration': 1.8, 'loop': False,
        'tracks': {
            'head_x': [[0, 0], [0.3, -0.55], [1.4, -0.55], [1.8, 0]],
            'eye_x': [[0, 0], [0.3, -0.8], [1.4, -0.8], [1.8, 0]],
            'brow_L_y': [[0, 0], [0.3, 0.55], [1.4, 0.55], [1.8, 0]],
            'brow_R_y': [[0, 0], [0.3, 0.55], [1.4, 0.55], [1.8, 0]],
            'shoulder_R': [[0, 0], [0.3, 0.5], [1.4, 0.5], [1.8, 0]],
            'elbow_R': [[0, 0.08], [0.3, 0.4], [1.4, 0.4], [1.8, 0.08]],
        }},
    'error': {
        'duration': 2.2, 'loop': False,
        'expression': 'concerned',
        'tracks': {
            'head_z': [[0, 0], [0.3, -0.15], [0.6, 0.15], [0.9, -0.15],
                       [1.2, 0.1], [1.5, 0], [2.2, 0]],
            'brow_L_y': [[0, -0.35], [2.2, -0.35]],
            'shoulder_L': [[0, 0.25], [2.2, 0.25]],
            'shoulder_R': [[0, 0.25], [2.2, 0.25]],
        }},
    'startup': {
        'duration': 2.0, 'loop': False,
        'expression': 'happy',
        'tracks': {
            'scale': [[0, 0.4], [1.2, 1.05], [1.6, 1.0], [2.0, 1.0]],
            'pos_y': [[0, 120], [1.2, -10], [1.6, 0], [2.0, 0]],
            'blink': [[0, 1], [0.8, 0], [2.0, 0]],
            'smile': [[0, 0], [1.0, 0.85], [2.0, 0.85]],
            'shoulder_R': [[0, 0], [1.2, 0.6], [2.0, 0.6]],
        }},
    'shutdown': {
        'duration': 2.4, 'loop': False,
        'tracks': {
            'shoulder_R': [[0, 0.9], [1.6, 0.9], [2.4, 0.9]],
            'wrist_R': [[0, 0.5], [0.3, -0.5], [0.6, 0.5], [0.9, -0.5],
                        [1.2, 0.3], [1.6, 0]],
            'smile': [[0, 0.6], [1.6, 0.6], [2.4, 0.6]],
            'head_z': [[0, 0.1], [1.6, 0.1], [2.4, 0.1]],
            'blink': [[0, 0], [1.8, 0], [2.0, 1], [2.4, 1]],
            'scale': [[0, 1.0], [1.8, 1.0], [2.4, 0.85]],
        }},
}

NAMES = list(MOTIONS.keys())


def _smooth(t):
    return t * t * (3 - 2 * t)


def sample_track(keys, t):
    """keys: [[time, value], ...] sorted. Returns interpolated value."""
    if not keys:
        return 0.0
    if t <= keys[0][0]:
        return keys[0][1]
    for i in range(len(keys) - 1):
        t0, v0 = keys[i]
        t1, v1 = keys[i + 1]
        if t0 <= t <= t1:
            if t1 == t0:
                return v1
            u = _smooth((t - t0) / (t1 - t0))
            return v0 + (v1 - v0) * u
    return keys[-1][1]


class MotionPlayer:
    """Layers one motion over expression-weighted base params.

    play(name): start motion (crossfade 0.35s from current).
    stop(): crossfade back to base.
    update(dt, base_params): returns full param dict for this frame.
    """

    def __init__(self):
        self.current = None
        self.t = 0.0
        self.prev_snapshot = {}
        self.blend = 1.0  # 0..1 progress into current motion
        self.blend_dur = 0.35

    def play(self, name, snapshot):
        if name not in MOTIONS:
            raise ValueError(f'unknown motion: {name}')
        self.prev_snapshot = dict(snapshot)
        self.current = name
        self.t = 0.0
        self.blend = 0.0

    def stop(self, snapshot):
        self.prev_snapshot = dict(snapshot)
        self.current = None
        self.blend = 0.0

    @property
    def active(self):
        return self.current

    def update(self, dt, base_params):
        out = dict(base_params)
        if self.current is None and self.blend >= 1.0:
            return out
        spec = MOTIONS.get(self.current)
        dur = spec['duration'] if spec else 1.0
        self.t += dt
        if spec and not spec['loop'] and self.t >= dur:
            # hold final frame, then release
            self.t = dur
        if self.blend < 1.0:
            self.blend = min(1.0, self.blend + dt / self.blend_dur)
        b = _smooth(self.blend)
        if spec:
            for param, keys in spec['tracks'].items():
                target = sample_track(keys, self.t)
                start = self.prev_snapshot.get(param, base_params.get(param, 0))
                out[param] = start + (target - start) * b
            if self.t >= dur and not spec['loop']:
                # motion finished: keep final pose blended in until stopped
                pass
        else:
            # blending back to base (numeric params only; strings like
            # 'viseme' snap)
            for k in self.prev_snapshot:
                if k in out:
                    sv, tv = self.prev_snapshot[k], out[k]
                    if isinstance(sv, (int, float)) and isinstance(tv, (int, float)):
                        out[k] = sv + (tv - sv) * b
                    elif b >= 1.0:
                        out[k] = tv
        if spec and spec['loop']:
            self.t %= dur
        return out

    def finished(self):
        if not self.current:
            return True
        spec = MOTIONS[self.current]
        return (not spec['loop']) and self.t >= spec['duration']
