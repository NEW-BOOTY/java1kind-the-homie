"""THE HOMIE(TM) - JSON parameter rig renderer (Pillow offscreen).
Copyright (c) Devin B. Royal. All Rights Reserved.

Independent 2D cutout rig. Not Live2D. Head turn is a 2.5D approximation
(translate + squash + parallax); it is not unrestricted 3D rotation.
"""
import json
import math
import os
import numpy as np
from PIL import Image


def _invert_affine(m):
    a, b, c, d, e, f = m[0][0], m[0][1], m[0][2], m[1][0], m[1][1], m[1][2]
    det = a * e - b * d
    if abs(det) < 1e-9:
        return (1, 0, 0, 0, 1, 0)
    ia, ib, id_, ie = e / det, -b / det, -d / det, a / det
    ic = -(ia * c + ib * f)
    if_ = -(id_ * c + ie * f)
    return (ia, ib, ic, id_, ie, if_)


def _mat_mult(A, B):
    return [[sum(A[i][k] * B[k][j] for k in range(3)) for j in range(3)]
            for i in range(2)] + [[0, 0, 1]]


def _translate(tx, ty):
    return [[1, 0, tx], [0, 1, ty], [0, 0, 1]]


def _rotate_deg(deg):
    r = math.radians(deg)
    c, s = math.cos(r), math.sin(r)
    return [[c, -s, 0], [s, c, 0], [0, 0, 1]]


def _scale(sx, sy):
    return [[sx, 0, 0], [0, sy, 0], [0, 0, 1]]


class Rig:
    def __init__(self, rig_path):
        self.rig_path = rig_path
        with open(rig_path) as f:
            self.spec = json.load(f)
        self.base = os.path.dirname(rig_path)
        self.canvas_w, self.canvas_h = self.spec['meta']['canvas']
        self.params = {k: v[2] for k, v in self.spec['parameters'].items()}
        self.bounds = {k: (v[0], v[1]) for k, v in self.spec['parameters'].items()}
        self.parts = self.spec['parts']
        self.images = {}
        for name, p in self.parts.items():
            if p.get('file'):
                img = Image.open(os.path.join(self.base, 'textures', p['file'])).convert('RGBA')
                self.images[name] = img
        # mouth sprites
        self.mouth_dir = os.path.join(self.base, 'textures', 'mouths')
        with open(os.path.join(self.mouth_dir, 'visemes.json')) as f:
            self.visemes = json.load(f)
        self.mouth_imgs = {}
        for vname, vmeta in self.visemes.items():
            self.mouth_imgs[vname] = Image.open(
                os.path.join(self.mouth_dir, vmeta['file'])).convert('RGBA')
        self.mouth_cx, self.mouth_cy = self.parts['mouth']['anchor_parent']
        # draw order
        self.order = sorted(self.parts, key=lambda n: self.parts[n]['z'])
        # children map
        self.children = {}
        for n, p in self.parts.items():
            self.children.setdefault(p['parent'], []).append(n)

    # ---- parameter handling -------------------------------------------------
    def default_params(self):
        return dict(self.params)

    def clamp(self, name, value):
        lo, hi = self.bounds.get(name, (-1e9, 1e9))
        return max(lo, min(hi, value))

    # ---- per-part dynamic transform from params ------------------------------
    def _part_dynamics(self, p):
        """Return dict of dynamic overrides per part: tx,ty,rot,sx,sy,opacity."""
        d = {n: {'tx': 0.0, 'ty': 0.0, 'rot': 0.0, 'sx': 1.0, 'sy': 1.0,
                 'opacity': 1.0} for n in self.parts}
        g = p.get
        # head
        d['head']['tx'] = 20 * g('head_x', 0)
        d['head']['sx'] = 1 - 0.05 * abs(g('head_x', 0))
        d['head']['ty'] = 14 * g('head_y', 0)
        d['head']['sy'] = 1 - 0.04 * abs(g('head_y', 0))
        d['head']['rot'] = 10 * g('head_z', 0)
        # brows
        d['brow_L']['ty'] = -9 * g('brow_L_y', 0)
        d['brow_R']['ty'] = -9 * g('brow_R_y', 0)
        d['brow_L']['rot'] = -14 * g('brow_L_a', 0)
        d['brow_R']['rot'] = 14 * g('brow_R_a', 0)
        # eyes
        blink = g('blink', 0)
        d['iris_L']['opacity'] = 1 - blink
        d['iris_R']['opacity'] = 1 - blink
        d['lid_L']['opacity'] = blink
        d['lid_R']['opacity'] = blink
        d['iris_L']['tx'] = 7 * g('eye_x', 0)
        d['iris_R']['tx'] = 7 * g('eye_x', 0)
        d['iris_L']['ty'] = 5 * g('eye_y', 0)
        d['iris_R']['ty'] = 5 * g('eye_y', 0)
        cheek = g('cheek', 0)
        d['lid_L']['ty'] = -3 * cheek
        d['lid_R']['ty'] = -3 * cheek
        # jaw / mouth
        d['jaw']['rot'] = 9 * g('jaw_open', 0)
        # torso
        d['torso']['rot'] = 5 * g('torso_x', 0)
        br = g('breath', 0)
        d['torso']['sy'] = 1 + 0.012 * br
        d['torso']['ty'] = -4 * br
        d['head']['ty'] += -3 * br
        # arms (viewer-L = character right? we use image-left as L)
        d['upper_arm_L']['rot'] = 75 * g('shoulder_L', 0)
        d['upper_arm_R']['rot'] = -75 * g('shoulder_R', 0)
        d['forearm_L']['rot'] = -130 * g('elbow_L', 0)
        d['forearm_R']['rot'] = 130 * g('elbow_R', 0)
        d['hand_L']['rot'] = 35 * g('wrist_L', 0)
        d['hand_R']['rot'] = -35 * g('wrist_R', 0)
        # legs
        sway = g('hip_sway', 0)
        d['thigh_L']['tx'] = 8 * sway
        d['thigh_R']['tx'] = 8 * sway
        d['thigh_L']['rot'] = 12 * sway
        d['thigh_R']['rot'] = 12 * sway
        d['shin_L']['rot'] = -80 * g('knee_L', 0)
        d['shin_R']['rot'] = -80 * g('knee_R', 0)
        d['shoe_L']['rot'] = 22 * g('ankle_L', 0)
        d['shoe_R']['rot'] = 22 * g('ankle_R', 0)
        return d

    def _mouth_sprite(self, p):
        """Return (image, anchor_y). Handles viseme / mouth_open / smile."""
        v = p.get('viseme')
        if v and v in self.mouth_imgs:
            return self.mouth_imgs[v], self.visemes[v]['anchor_y'], 1.0
        mo = p.get('mouth_open', 0)
        sm = p.get('smile', 0)
        if mo > 0.02:
            # crossfade closed -> open
            return ('blend', 'closed', 'open', mo)
        if sm > 0.02:
            return ('blend', 'closed', 'wide_smile', min(1.0, sm))
        return self.mouth_imgs['closed'], self.visemes['closed']['anchor_y'], 1.0

    # ---- render ---------------------------------------------------------------
    def render(self, params=None, out_size=None):
        p = self.default_params()
        if params:
            for k, v in params.items():
                if k in self.bounds:
                    p[k] = self.clamp(k, v)
                else:
                    p[k] = v  # e.g. 'viseme'
        dyn = self._part_dynamics(p)
        cw, ch = self.canvas_w, self.canvas_h
        # root transform: scale + position
        s = p.get('scale', 1.0)
        cx, cy = cw / 2, ch / 2
        m_root = _mat_mult(
            _translate(cx + p.get('pos_x', 0), cy + p.get('pos_y', 0)),
            _mat_mult(_scale(s, s), _translate(-cx, -cy)))
        canvas = Image.new('RGBA', (cw, ch), (0, 0, 0, 0))
        # pass 1: matrices in hierarchy order (parents before children)
        pmats = {None: m_root}
        topo = []
        stack = [None]
        seen = set()
        while stack:
            par = stack.pop()
            for child in self.children.get(par, []):
                if child not in seen:
                    seen.add(child)
                    topo.append(child)
                    stack.append(child)
        for name in topo:
            spec = self.parts[name]
            pm = pmats[spec['parent']]
            dd = dyn[name]
            px, py = spec['pivot']
            ax, ay = spec['anchor_parent']
            m = _mat_mult(pm, _translate(ax - px, ay - py))
            m = _mat_mult(m, _translate(dd['tx'], dd['ty']))
            m = _mat_mult(m, _translate(px, py))
            m = _mat_mult(m, _rotate_deg(dd['rot']))
            m = _mat_mult(m, _scale(dd['sx'], dd['sy']))
            m = _mat_mult(m, _translate(-px, -py))
            pmats[name] = m
        # pass 2: composite in z-order
        for name in self.order:
            m = pmats[name]
            dd = dyn[name]
            if name == 'mouth':
                self._render_mouth(canvas, m, p)
                continue
            img = self.images.get(name)
            if img is None:
                continue
            if dd['opacity'] < 1.0:
                a = np.asarray(img).copy()
                a[..., 3] = (a[..., 3].astype(np.float32) * dd['opacity']).astype(np.uint8)
                img = Image.fromarray(a)
            inv = _invert_affine(m)
            warped = img.transform((cw, ch), Image.AFFINE, inv, resample=Image.BICUBIC)
            canvas.alpha_composite(warped)
        if out_size:
            canvas = canvas.resize(out_size, Image.LANCZOS)
        return canvas

    def _render_mouth(self, canvas, m_head, p):
        cw, ch = self.canvas_w, self.canvas_h
        sel = self._mouth_sprite(p)
        if isinstance(sel, tuple) and sel[0] == 'blend':
            _, n1, n2, w = sel
            i1 = self.mouth_imgs[n1]
            i2 = self.mouth_imgs[n2]
            if i2.size != i1.size:
                i2 = i2.resize(i1.size, Image.LANCZOS)
            a = np.asarray(i1).astype(np.float32) * (1 - w) + \
                np.asarray(i2).astype(np.float32) * w
            img = Image.fromarray(a.astype(np.uint8))
            ay = self.visemes[n1]['anchor_y']
        else:
            img, ay, _ = sel
        # position in head-local: (mouth_cx - w/2, mouth_cy - ay).
        # NOTE: pmats['mouth'] already includes the part anchor translation
        # (mouth_cx, mouth_cy), so only offset by the sprite's own anchor here.
        # (A previous revision translated by (mouth_cx, mouth_cy) a second time,
        #  which misplaced the mouth sprite onto the forearm. Fixed 2026-10-16.)
        wpx = img.width
        m = _mat_mult(m_head, _translate(-wpx / 2, -ay))
        inv = _invert_affine(m)
        warped = img.transform((cw, ch), Image.AFFINE, inv, resample=Image.BICUBIC)
        canvas.alpha_composite(warped)
