# License and Rights — THE HOMIE™ Character

Copyright © Devin B. Royal. All Rights Reserved.

## Ownership

THE HOMIE™ character — artwork, rig, animations, expressions, software, and
documentation in this archive — is the exclusive property of **Devin B. Royal**.
The character is intended for commercial redistribution, enterprise software,
subscriptions, modification, and future platforms, at Devin's sole discretion.

## Third-party tools, assets, and licenses

| Component | License / terms | Redistribution notes |
|---|---|---|
| Python runtime (`homie_runtime/`, widget) | Written for this project; © Devin B. Royal | No third-party code copied in |
| Pillow (rendering) | HPND (Pillow license) | Runtime dependency only, not bundled |
| NumPy | BSD-3-Clause | Runtime dependency only, not bundled |
| PySide6 (desktop widget) | **LGPL-3.0** | App must comply with LGPL: dynamic linking, allow relinking, include LGPL text for distributed apps. Not bundled in this archive. |
| Rhubarb Lip Sync CLI (used to generate test cues) | BSD-3-Clause (Daniel S. Wolf) | Binary NOT bundled; cues JSON is data. Users needing phoneme timelines fetch Rhubarb themselves. |
| TTS voice (test speech audio) | Meta Shortwave API, `avocado_v2:MAI_03` | Test asset only (`work/`, not shipped). Regenerate or replace for production. |
| rembg/u2netp (segmentation) | Apache-2.0 / model license | Build tool only, not shipped. |
| pytoshop, psd-tools, scipy (build tools) | MIT / MIT / BSD-3-Clause | Build tools only, not shipped. |
| Source artwork | Segmented and reconstructed from Devin B. Royal's reference sheet (his property) | — |
| ffmpeg (demo encode) | GPL/LGPL per build | Build tool only, not bundled. |

## No ownership transfer of third-party SDKs

Nothing in this archive transfers ownership of PySide6/Qt, Rhubarb, or any
other third-party SDK. Users must obtain their own licenses where required
(notably: Qt commercial vs LGPL obligations for closed distribution).

## Live2D

No Live2D SDK, Editor, or runtime is included. If the character is later
ported to Live2D Cubism, the Cubism Editor/SDK license terms apply to that
derivative work.
