#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/../.."
source tests/support/pg.sh
trap stop_pg EXIT
node --test tests/db/rls.test.mjs
