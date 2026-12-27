# Motions — 15 animation states

Copyright © Devin B. Royal. All Rights Reserved.

All in `animations/*.json`, playable via `play_animation(name)`, smooth
0.35 s crossfade transitions, any state → idle (or another state).

| # | Name | Loop | Description |
|---|---|---|---|
| 1 | idle | yes | breathing, blinking, subtle sway |
| 2 | greeting | no | smile + right-arm wave, returns to idle |
| 3 | listening | yes | head tilt, brow raise, lean-in |
| 4 | thinking | no | right hand to chin, gaze away |
| 5 | speaking | yes | gesture track; mouth driven live by lip-sync |
| 6 | laughing | no | torso shake, head back, jaw open |
| 7 | walking | yes | alternating legs, counter-swing arms, hip sway |
| 8 | waving | yes | right arm up, forearm wave |
| 9 | celebration | no | both arms up, small hops |
| 10 | sleeping | yes | eyes closed, deep breath, head down |
| 11 | waking | no | stretch up, blink awake |
| 12 | notification | no | head/eye turn to side, brow raise, arm lift |
| 13 | error | no | concerned + head shake |
| 14 | startup | no | scale/position entrance + greeting |
| 15 | shutdown | no | farewell wave, eyes close, settle |

`MotionPlayer` (`integration/homie_runtime/motions.py`) layers a motion over
expression-weighted base params; `finished()` reports one-shot completion.
Keyframes interpolate with smoothstep; all tracks validated (sorted keys,
positive duration) by the test suite.
