"""THE HOMIE(TM) - PySide6 desktop avatar widget.
Copyright (c) Devin B. Royal. All Rights Reserved.

Drop-in widget for the existing Python/PySide6 THE HOMIE desktop app.
Does NOT touch host AI, memory, personality, or conversation engines.

Usage:
    from homie_runtime.adapter import HomieAdapter
    from homie_widget import HomieWidget

    avatar = HomieAdapter('runtime/rig.json')
    w = HomieWidget(avatar)
    w.show()
    avatar.handle_event('AVATAR_GREETING')   # from host logic

Low-resource: renders at widget size (default 300px tall), pauses when hidden.
"""
import sys
import time

from PySide6.QtCore import Qt, QTimer
from PySide6.QtGui import QImage, QPixmap
from PySide6.QtWidgets import QWidget, QApplication


class HomieWidget(QWidget):
    def __init__(self, adapter, target_height=420, fps=30, parent=None):
        super().__init__(parent)
        self.adapter = adapter
        self.target_height = target_height
        self._fps = fps
        self._last = time.perf_counter()
        self._pixmap = None
        self._paused = False
        # keep widget aspect from rig canvas (720x1600)
        cw, ch = adapter.rig.canvas_w, adapter.rig.canvas_h
        w = int(target_height * cw / ch)
        self.setFixedSize(w, target_height)
        self.setAttribute(Qt.WA_TranslucentBackground, True)
        self.setWindowFlags(Qt.FramelessWindowHint | Qt.WindowStaysOnTopHint
                            | Qt.Tool)
        self.timer = QTimer(self)
        self.timer.timeout.connect(self._tick)
        self.timer.start(int(1000 / fps))

    def _tick(self):
        if self._paused or not self.isVisible():
            return
        now = time.perf_counter()
        dt = min(0.1, now - self._last)
        self._last = now
        params = self.adapter.update(dt)
        frame = self.adapter.render_params(
            params, out_size=(self.width(), self.height()))
        data = frame.tobytes()
        qimg = QImage(data, frame.width, frame.height,
                      QImage.Format_RGBA8888)
        self._pixmap = QPixmap.fromImage(qimg)
        self.update()

    def paintEvent(self, event):  # noqa: N802
        from PySide6.QtGui import QPainter
        if self._pixmap is None:
            return
        p = QPainter(self)
        p.drawPixmap(0, 0, self._pixmap)
        p.end()

    def pause(self):
        self._paused = True

    def resume(self):
        self._paused = False
        self._last = time.perf_counter()

    def mousePressEvent(self, event):  # noqa: N802
        # click-through drag support hooks (host may override)
        super().mousePressEvent(event)


def demo():
    """Standalone demo window (no host app needed)."""
    from homie_runtime.adapter import HomieAdapter
    import os
    here = os.path.dirname(os.path.abspath(__file__))
    rig = os.path.join(here, '..', 'runtime', 'rig.json')
    app = QApplication(sys.argv)
    avatar = HomieAdapter(os.path.normpath(rig))
    w = HomieWidget(avatar)
    w.show()
    avatar.handle_event('AVATAR_GREETING')
    # scripted demo sequence
    seq = [('AVATAR_GREETING', 3), ('AVATAR_SPEAKING', 6), ('AVATAR_HAPPY', 3),
           ('AVATAR_THINKING', 4), ('AVATAR_WALKING', 4), ('AVATAR_IDLE', 4)]
    state = {'i': 0, 't': 0.0}

    def advance():
        pass  # driven by tick below

    # feed fake amplitude while speaking for the demo
    import math
    tick_t = {'t': 0.0}
    orig_tick = w._tick

    def tick():
        tick_t['t'] += 1 / 30
        # simple script advancement
        state['t'] += 1 / 30
        ev, dur = seq[state['i']]
        if state['t'] >= dur:
            state['t'] = 0
            state['i'] = (state['i'] + 1) % len(seq)
            avatar.handle_event(seq[state['i']][0])
        if seq[state['i']][0] == 'AVATAR_SPEAKING':
            avatar.set_audio_amplitude(
                0.5 + 0.5 * math.sin(tick_t['t'] * 9) * math.sin(tick_t['t'] * 2.3))
        orig_tick()

    w._tick = tick
    sys.exit(app.exec())


if __name__ == '__main__':
    demo()
