#!/usr/bin/env bash
# Copyright © 2026 Devin B. Royal. All Rights Reserved.
set -euo pipefail
cd "$(dirname "$0")"
echo "THE HOMIE studio — local dev (no Docker). Tests: node tests.mjs"
exec npx wrangler dev --local
# Copyright © 2026 Devin B. Royal. All Rights Reserved.
