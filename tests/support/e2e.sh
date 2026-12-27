#!/usr/bin/env bash
# Builds against a local database and the Supabase stand-in, then runs Playwright.
set -euo pipefail
cd "$(dirname "$0")/../.."
source tests/support/pg.sh
SHIM=""
trap '[ -n "$SHIM" ] && kill "$SHIM" 2>/dev/null; stop_pg' EXIT
export TEST_PASSWORD="$(node -e 'console.log(require("crypto").randomBytes(12).toString("hex"))')"
"$PGBIN/psql" "$DATABASE_URL" -v ON_ERROR_STOP=1 -q -v pw="$TEST_PASSWORD" <<'SQL'
insert into auth.users (email, password) values ('admin@example.test', :'pw'), ('user@example.test', :'pw');
update public.profiles set role = 'admin' where email = 'admin@example.test';
SQL
export NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:54321 NEXT_PUBLIC_SUPABASE_ANON_KEY=local-test-key NEXT_PUBLIC_SITE_URL=http://localhost:3100
node tests/support/fake-supabase.mjs & SHIM=$!
npx next build >/dev/null
npx playwright test "$@"
