"""THE HOMIE(TM) - 15 blendable expressions.
Copyright (c) Devin B. Royal. All Rights Reserved.

Each expression: param offsets + optional viseme. Weights blend linearly.
"""
EXPRESSIONS = {
    'neutral':   {'params': {}, 'viseme': 'closed'},
    'happy':     {'params': {'smile': 0.8, 'cheek': 0.5, 'brow_L_y': 0.15,
                             'brow_R_y': 0.15}, 'viseme': 'wide_smile'},
    'excited':   {'params': {'smile': 1.0, 'brow_L_y': 0.5, 'brow_R_y': 0.5,
                             'breath': 0.3, 'head_y': -0.15}, 'viseme': 'open'},
    'surprised': {'params': {'brow_L_y': 0.8, 'brow_R_y': 0.8, 'jaw_open': 0.6,
                             'head_y': -0.2}, 'viseme': 'O'},
    'confused':  {'params': {'brow_L_y': 0.5, 'brow_R_y': -0.3, 'brow_L_a': 0.4,
                             'head_z': 0.18}, 'viseme': 'closed'},
    'thinking':  {'params': {'brow_L_y': -0.2, 'eye_x': -0.4, 'head_z': -0.12,
                             'blink': 0.15}, 'viseme': 'closed'},
    'concerned': {'params': {'brow_L_y': -0.4, 'brow_R_y': -0.4, 'brow_L_a': -0.3,
                             'brow_R_a': 0.3, 'smile': -0.2}, 'viseme': 'FV'},
    'serious':   {'params': {'brow_L_y': -0.5, 'brow_R_y': -0.5, 'smile': -0.25,
                             'eye_y': 0.1}, 'viseme': 'closed'},
    'confident': {'params': {'smile': 0.4, 'brow_L_y': -0.2, 'head_y': -0.12,
                             'head_x': 0.1}, 'viseme': 'wide_smile'},
    'laughing':  {'params': {'smile': 1.0, 'cheek': 0.8, 'jaw_open': 0.7,
                             'blink': 0.35, 'head_z': 0.12, 'head_y': -0.2},
                  'viseme': 'open'},
    'sad':       {'params': {'brow_L_y': 0.3, 'brow_R_y': 0.3, 'brow_L_a': 0.5,
                             'brow_R_a': -0.5, 'smile': -0.5, 'head_y': 0.2},
                  'viseme': 'closed'},
    'curious':   {'params': {'brow_L_y': 0.6, 'head_z': 0.2, 'eye_x': 0.3,
                             'head_x': 0.15}, 'viseme': 'E'},
    'listening': {'params': {'brow_L_y': 0.2, 'head_z': 0.15, 'eye_x': -0.2,
                             'head_x': -0.1}, 'viseme': 'closed'},
    'speaking':  {'params': {'jaw_open': 0.25, 'brow_L_y': 0.1}, 'viseme': None},
    'sleeping':  {'params': {'blink': 1.0, 'brow_L_y': -0.3, 'brow_R_y': -0.3,
                             'head_y': 0.3, 'breath': 0.8}, 'viseme': 'closed'},
}

NAMES = list(EXPRESSIONS.keys())


def apply_expressions(base_params, weighted):
    """weighted: list of (name, weight). Returns new param dict."""
    out = dict(base_params)
    out.pop('viseme', None)
    viseme = None
    for name, w in weighted:
        if name not in EXPRESSIONS or w <= 0:
            continue
        spec = EXPRESSIONS[name]
        for k, v in spec['params'].items():
            out[k] = out.get(k, 0) + v * w
        if spec.get('viseme') and viseme is None:
            viseme = spec['viseme']
    if viseme:
        out['viseme'] = viseme
    return out
