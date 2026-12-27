"""Asset integrity: every referenced file exists, is a valid image, has alpha.
Copyright (c) Devin B. Royal. All Rights Reserved."""
import json
import os

from PIL import Image

BASE = os.path.normpath(os.path.join(os.path.dirname(__file__), '..'))
RIG = os.path.join(BASE, 'runtime', 'rig.json')
TX = os.path.join(BASE, 'runtime', 'textures')


def _rig():
    with open(RIG) as f:
        return json.load(f)


def test_rig_json_loads():
    r = _rig()
    assert r['meta']['name'] == 'THE HOMIE'
    assert len(r['parts']) == 24
    assert len(r['parameters']) >= 25


def test_part_files_exist_and_valid():
    r = _rig()
    for name, p in r['parts'].items():
        if not p.get('file'):
            continue
        fp = os.path.join(TX, p['file'])
        assert os.path.isfile(fp), f'missing texture for {name}'
        im = Image.open(fp)
        assert im.mode == 'RGBA', f'{name} not RGBA'
        w, h = im.size
        assert w > 4 and h > 4, f'{name} degenerate size'
        alpha = im.split()[3]
        assert alpha.getbbox(), f'{name} fully transparent'


def test_hierarchy_acyclic():
    r = _rig()
    parts = r['parts']
    for name in parts:
        seen = set()
        cur = name
        while cur is not None:
            assert cur not in seen, f'cycle at {name}'
            seen.add(cur)
            cur = parts[cur]['parent']


def test_visemes_complete():
    with open(os.path.join(TX, 'mouths', 'visemes.json')) as f:
        vm = json.load(f)
    required = {'closed', 'A', 'E', 'I', 'O', 'U', 'MBP', 'FV', 'L',
                'wide_smile', 'open', 'rounded'}
    assert required <= set(vm), f'missing visemes: {required - set(vm)}'
    for v, m in vm.items():
        fp = os.path.join(TX, 'mouths', m['file'])
        assert os.path.isfile(fp), f'missing viseme image {v}'
        im = Image.open(fp)
        assert im.split()[3].getbbox(), f'viseme {v} fully transparent'


def test_expressions_json():
    d = os.path.join(BASE, 'runtime', 'expressions')
    files = [f for f in os.listdir(d) if f.endswith('.json')]
    assert len(files) == 15, f'expected 15 expressions, got {len(files)}'


def test_motions_json():
    d = os.path.join(BASE, 'animations')
    files = [f for f in os.listdir(d) if f.endswith('.json')]
    assert len(files) == 15, f'expected 15 motions, got {len(files)}'
    for f in files:
        with open(os.path.join(d, f)) as fh:
            m = json.load(fh)
        assert m['duration'] > 0
        assert isinstance(m['tracks'], dict) and m['tracks']
        for param, keys in m['tracks'].items():
            assert len(keys) >= 1
            ts = [k[0] for k in keys]
            assert ts == sorted(ts), f'{f}:{param} keys not sorted'


def test_psd_exists_and_layered():
    from psd_tools import PSDImage
    fp = os.path.join(BASE, 'source', 'layered', 'the_homie.psd')
    assert os.path.isfile(fp), 'layered PSD missing'
    psd = PSDImage.open(fp)
    assert len(psd) >= 10, f'expected >=10 layers, got {len(psd)}'
