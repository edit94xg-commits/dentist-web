#!/usr/bin/env bash
# Starts a throwaway PostgreSQL cluster and loads the schema. Source this file.
PGBIN="${PGBIN:-$(dirname "$(ls /usr/lib/postgresql/*/bin/pg_ctl 2>/dev/null | tail -1)")}"
[ -x "$PGBIN/pg_ctl" ] || PGBIN="$(dirname "$(command -v pg_ctl)")"
PGDIR="$(mktemp -d /tmp/dentist-pg.XXXXXX)"
RUNAS=()
if [ "$(id -u)" = 0 ]; then chown postgres "$PGDIR"; RUNAS=(runuser -u postgres --); fi
"${RUNAS[@]}" "$PGBIN/initdb" -D "$PGDIR/data" -U postgres --auth=trust >/dev/null
"${RUNAS[@]}" "$PGBIN/pg_ctl" -D "$PGDIR/data" -o "-p 54329 -k $PGDIR -c listen_addresses=127.0.0.1" -l "$PGDIR/log" -w start >/dev/null
export DATABASE_URL="postgres://postgres@127.0.0.1:54329/postgres"
stop_pg() { "${RUNAS[@]}" "$PGBIN/pg_ctl" -D "$PGDIR/data" -m immediate stop >/dev/null; rm -rf "$PGDIR"; }
for f in tests/support/supabase-shim.sql supabase/migrations/*.sql; do
  "$PGBIN/psql" "$DATABASE_URL" -v ON_ERROR_STOP=1 -q -f "$f"
done
