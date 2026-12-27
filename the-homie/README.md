# THE HOMIE — Character Studio
Copyright © 2026 Devin B. Royal. All Rights Reserved.

Live: https://the-homie.java1kind.xyz/

Interactive character studio built on THE HOMIE's audited 2D rig data
(24 parts, 30 parameters, 15 expressions, 15 animations, 12 visemes).
Compose a scene, play the keyframed animation on stage, save it to your
private workspace, reload it later, and export scene JSON.

Honest limits: 2D front-view SVG studio render (not source PNG textures,
not Live2D, not 3D). No AI companion, chatbot, voice, or memory.
Dialogue-to-viseme mapping is a deterministic letter mapping for scene
planning, not phoneme-accurate lip sync.

## Run locally (no Docker required)
```bash
node tests.mjs        # plain-node test suite
./start.sh            # npx wrangler dev with local D1
```
Docker is optional and never required.

## API
- `GET /health`, `GET /api/catalog`
- `POST /api/register|login|logout`, `GET /api/me`
- `GET/POST /api/records`, `POST /api/run` (save scene), `GET /api/export?id=`, `GET /api/audit`
Auth: PBKDF2 hashing, hashed session tokens, HttpOnly Secure cookie,
CSRF header on mutations, login throttling, per-user tenant isolation.

Support: Java1kind@programmer.net
Copyright © 2026 Devin B. Royal. All Rights Reserved.

Deployment note: the Cloudflare account reached the free-tier limit of
10 D1 databases, so this platform uses `the_homie_`-prefixed tables in the
shared `j1k-ai-bridge` D1. Tenant isolation by user_id is unchanged.
Move to a dedicated `j1k-the-homie` D1 when a slot frees up.
