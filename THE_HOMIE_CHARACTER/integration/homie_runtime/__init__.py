"""THE HOMIE(TM) runtime package.
Copyright (c) Devin B. Royal. All Rights Reserved."""
from .rig import Rig
from .adapter import HomieAdapter, EVENTS, EVENT_MAP
from .expressions import EXPRESSIONS, NAMES as EXPRESSION_NAMES
from .motions import MOTIONS, NAMES as MOTION_NAMES, MotionPlayer
from .lipsync import AmplitudeDriver, VisemeTimeline

__all__ = ['Rig', 'HomieAdapter', 'EVENTS', 'EVENT_MAP', 'EXPRESSIONS',
           'EXPRESSION_NAMES', 'MOTIONS', 'MOTION_NAMES', 'MotionPlayer',
           'AmplitudeDriver', 'VisemeTimeline']
__version__ = '1.0.0'
