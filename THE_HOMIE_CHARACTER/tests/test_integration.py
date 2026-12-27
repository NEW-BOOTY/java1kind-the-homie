"""Adapter API surface, events, lip-sync, motion player.
Copyright (c) Devin B. Royal. All Rights Reserved."""
import os

import pytest

BASE = os.path.normpath(os.path.join(os.path.dirname(__file__), '..'))

import sys
sys.path.insert(0, BASE)
from integration.homie_runtime.adapter import HomieAdapter, EVENTS  # noqa: E402
from integration.homie_runtime.expressions import EXPRESSIONS  # noqa: E402
from integration.homie_runtime.motions import MOTIONS, MotionPlayer, sample_track  # noqa: E402
from integration.homie_runtime.lipsync import (AmplitudeDriver, VisemeTimeline,  # noqa: E402
                                               RHUBARB_MAP)


def _a():
    return HomieAdapter(os.path.join(BASE, 'runtime', 'rig.json'))


def test_api_surface():
    a = _a()
    for fn in ['set_expression', 'play_animation', 'stop_animation',
               'set_eye_target', 'set_mouth_open', 'set_viseme',
               'set_audio_amplitude', 'set_speaking', 'set_character_scale',
               'set_character_position', 'reset_character', 'handle_event',
               'update', 'render']:
        assert callable(getattr(a, fn)), f'missing {fn}'


def test_fourteen_events():
    assert len(EVENTS) == 14
    a = _a()
    for ev in EVENTS:
        assert a.handle_event(ev) is True
    with pytest.raises(ValueError):
        a.handle_event('AVATAR_FLY')


def test_expression_blending():
    from integration.homie_runtime.expressions import apply_expressions
    out = apply_expressions({'smile': 0}, [('happy', 1.0)])
    assert out['smile'] == pytest.approx(0.8)
    assert out['viseme'] == 'wide_smile'
    out2 = apply_expressions({'smile': 0}, [('happy', 0.5)])
    assert out2['smile'] == pytest.approx(0.4)


def test_fifteen_expressions():
    assert len(EXPRESSIONS) == 15


def test_fifteen_motions():
    assert len(MOTIONS) == 15


def test_motion_player_lifecycle():
    mp = MotionPlayer()
    base = {'smile': 0}
    mp.play('greeting', base)
    assert mp.active == 'greeting'
    p1 = mp.update(0.5, base)
    assert p1['shoulder_R'] > 0.3
    mp.stop(base)
    assert mp.active is None


def test_sample_track():
    assert sample_track([[0, 0], [1, 10]], 0.5) == pytest.approx(5.0)
    assert sample_track([[0, 0], [1, 10]], -1) == 0
    assert sample_track([[0, 0], [1, 10]], 5) == 10


def test_amplitude_driver():
    d = AmplitudeDriver()
    assert d.push(0.0, 1 / 30) == 0.0
    v = d.push(1.0, 1 / 30)
    assert 0 < v <= 1.0
    d.reset()
    assert d.level == 0.0


def test_rhubarb_timeline_loads():
    fp = os.path.join(BASE, 'runtime', 'lipsync_test_cues.json')
    tl = VisemeTimeline.from_rhubarb_json(fp)
    assert len(tl.cues) == 18
    assert tl.duration == pytest.approx(3.56, abs=0.05)
    assert tl.at(0.2) == 'FV'  # 0.16-0.30 cue
    assert set(tl.cues[i][2] for i in range(len(tl.cues))) <= set(
        ['closed', 'A', 'E', 'I', 'O', 'U', 'MBP', 'FV', 'L',
         'wide_smile', 'open', 'rounded'])


def test_rhubarb_map_covers_codes():
    assert set(RHUBARB_MAP) >= set('ABCDEFGHX')


def test_speaking_drives_mouth():
    a = _a()
    a.handle_event('AVATAR_SPEAKING')
    a.set_audio_amplitude(0.9)
    p = a.update(1 / 30)
    assert p['mouth_open'] > 0.1
    a.set_speaking(False)
    p2 = a.update(1 / 30)
    assert p2['mouth_open'] == 0.0


def test_reset():
    a = _a()
    a.set_expression('happy')
    a.play_animation('waving')
    a.set_character_scale(2.0)
    a.reset_character()
    assert a.base['scale'] == 1.0
    assert a.expression_weights == {'neutral': 1.0}
    assert a.player.active is None
