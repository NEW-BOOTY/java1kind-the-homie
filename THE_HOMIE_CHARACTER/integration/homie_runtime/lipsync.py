"""THE HOMIE(TM) - lip-sync drivers.
Copyright (c) Devin B. Royal. All Rights Reserved.

Two honest drivers:
1. AmplitudeDriver: external audio amplitude (0..1) -> mouth_open + jaw.
   This is AMPLITUDE-BASED, not phoneme-accurate. Do not claim otherwise.
2. VisemeTimeline: explicit time-aligned viseme schedule, e.g. produced by
   Rhubarb Lip Sync from real speech audio. load_rhubarb_json() accepts
   Rhubarb's JSON output format (mouthCues with start/end/value).

No TTS/STT is built here. Real phoneme accuracy requires real speech audio
processed by Rhubarb (or equivalent) externally.
"""

# Rhubarb viseme code -> our viseme sprite name
RHUBARB_MAP = {
    'A': 'A',  # open
    'B': 'MBP',  # M/B/P pressed
    'C': 'E',  # E-ish
    'D': 'FV',  # F/V teeth
    'E': 'L',  # L-ish
    'F': 'FV',  # U-ish -> use FV narrow
    'G': 'FV',
    'H': 'L',
    'X': 'closed',  # idle/closed
}


class AmplitudeDriver:
    """Maps a smoothed amplitude envelope to mouth_open/jaw_open."""

    def __init__(self, attack=0.25, release=0.12, gain=1.6, floor=0.06):
        self.attack = attack
        self.release = release
        self.gain = gain
        self.floor = floor
        self.level = 0.0

    def push(self, amplitude, dt):
        """amplitude: 0..1 instantaneous. dt: seconds. Returns mouth_open 0..1."""
        target = min(1.0, max(0.0, amplitude) * self.gain)
        rate = self.attack if target > self.level else self.release
        # exponential approach
        k = 1 - pow(0.001, dt / max(rate, 1e-3))
        self.level += (target - self.level) * min(1.0, k * 8)
        if self.level < self.floor:
            return 0.0
        return min(1.0, self.level)

    def reset(self):
        self.level = 0.0


class VisemeTimeline:
    """Explicit (start, end, viseme) schedule. Overrides amplitude while active."""

    def __init__(self):
        self.cues = []  # (start, end, viseme_name)

    def add(self, start, end, viseme):
        self.cues.append((float(start), float(end), viseme))
        self.cues.sort()

    def clear(self):
        self.cues = []

    def at(self, t):
        for s, e, v in self.cues:
            if s <= t < e:
                return v
        return None

    @property
    def duration(self):
        return max((e for _, e, _ in self.cues), default=0.0)

    @classmethod
    def from_rhubarb_json(cls, path_or_dict):
        """Load Rhubarb Lip Sync JSON (dialogue 'mouthCues')."""
        import json as _json
        data = _json.load(open(path_or_dict)) if isinstance(path_or_dict, str) else path_or_dict
        tl = cls()
        cues = data.get('mouthCues', data.get('mouth_cues', []))
        for cue in cues:
            code = cue.get('value')
            vis = RHUBARB_MAP.get(code, 'closed')
            tl.add(cue.get('start', 0), cue.get('end', 0), vis)
        return tl

    def to_dict(self):
        return [{'start': s, 'end': e, 'viseme': v} for s, e, v in self.cues]
