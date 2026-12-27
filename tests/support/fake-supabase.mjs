// LOCAL TESTING ONLY. Implements just the Supabase HTTP calls this app makes,
// running every query in PostgreSQL under the caller's role so RLS applies.
import { createHmac, randomBytes } from "node:crypto";
import { createServer } from "node:http";
import pg from "pg";

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL, types: { getTypeParser: (id, f) => (id === 1082 ? (v) => v : pg.types.getTypeParser(id, f)) } });
const secret = randomBytes(32);
const b64 = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
const sign = (body) => createHmac("sha256", secret).update(body).digest("base64url");
const token = (sub) => {
  const body = `${b64({ alg: "HS256", typ: "JWT" })}.${b64({ sub, role: "authenticated", exp: Math.floor(Date.now() / 1000) + 3600 })}`;
  return `${body}.${sign(body)}`;
};
const subject = (req) => {
  const [h, p, s] = (req.headers.authorization ?? "").replace("Bearer ", "").split(".");
  return s && sign(`${h}.${p}`) === s ? JSON.parse(Buffer.from(p, "base64url")).sub : null;
};
const ident = (v) => {
  if (!/^[a-z_]+$/.test(v)) throw new Error("bad identifier");
  return `"${v}"`;
};

async function run(sub, sql, params) {
  const c = await pool.connect();
  try {
    await c.query("begin");
    await c.query(`set local role ${sub ? "authenticated" : "anon"}`);
    await c.query("select set_config('request.jwt.claim.sub', $1, true)", [sub ?? ""]);
    const r = await c.query(sql, params);
    await c.query("commit");
    return r;
  } catch (e) {
    await c.query("rollback");
    throw e;
  } finally {
    c.release();
  }
}

createServer(async (req, res) => {
  const url = new URL(req.url, "http://x");
  let raw = "";
  for await (const chunk of req) raw += chunk;
  const body = raw ? JSON.parse(raw) : {};
  const send = (status, data, headers = {}) => {
    res.writeHead(status, { "content-type": "application/json", ...headers });
    res.end(req.method === "HEAD" || data === undefined ? "" : JSON.stringify(data));
  };
  const sub = subject(req);
  try {
    if (url.pathname === "/health") return send(200, {});
    if (url.pathname === "/auth/v1/token") {
      const { rows } = await pool.query("select id, email from auth.users where email = $1 and password = $2", [body.email, body.password]);
      if (!rows[0]) return send(400, { error: "invalid_grant", error_description: "Invalid login credentials" });
      const user = { ...rows[0], aud: "authenticated", role: "authenticated" };
      return send(200, { access_token: token(user.id), token_type: "bearer", expires_in: 3600, expires_at: Math.floor(Date.now() / 1000) + 3600, refresh_token: "test", user });
    }
    if (url.pathname === "/auth/v1/user") {
      if (!sub) return send(401, { message: "no session" });
      const { rows } = await pool.query("select id, email from auth.users where id = $1", [sub]);
      return send(200, { ...rows[0], aud: "authenticated", role: "authenticated" });
    }
    if (url.pathname === "/auth/v1/logout") return send(204);

    const rpc = url.pathname.match(/^\/rest\/v1\/rpc\/(\w+)$/);
    if (rpc) {
      const keys = Object.keys(body);
      const args = keys.map((k, i) => `${ident(k)} => $${i + 1}`).join(", ");
      const { rows } = await run(sub, `select public.${ident(rpc[1])}(${args}) as r`, keys.map((k) => body[k]));
      return send(200, rows[0].r);
    }
    const table = url.pathname.match(/^\/rest\/v1\/(\w+)$/)?.[1];
    if (!table) return send(404, {});
    const params = [];
    const where = [];
    for (const [k, v] of url.searchParams) {
      if (v.startsWith("eq.")) where.push(`${ident(k)} = $${params.push(v.slice(3))}`);
    }
    const filter = where.length ? ` where ${where.join(" and ")}` : "";
    const sel = url.searchParams.get("select") ?? "*";
    const cols = sel === "*" ? "*" : sel.split(",").map((c) => ident(c.trim())).join(", ");
    if (req.method === "PATCH") {
      const set = Object.entries(body).map(([k, v]) => `${ident(k)} = $${params.push(v)}`);
      const { rows } = await run(sub, `update public.${ident(table)} set ${set}${filter} returning ${cols}`, params);
      return send(200, rows);
    }
    const [col, dir] = (url.searchParams.get("order") ?? "").split(".");
    let sql = `select ${cols} from public.${ident(table)}${filter}`;
    if (col) sql += ` order by ${ident(col)} ${dir === "desc" ? "desc" : "asc"}`;
    sql += ` limit ${Number(url.searchParams.get("limit") ?? 1000)} offset ${Number(url.searchParams.get("offset") ?? 0)}`;
    const { rows } = await run(sub, sql, params);
    const total = (await run(sub, `select count(*)::int n from public.${ident(table)}${filter}`, params)).rows[0].n;
    const one = req.headers.accept?.includes("vnd.pgrst.object");
    send(200, one ? rows[0] : rows, { "content-range": `0-${Math.max(rows.length - 1, 0)}/${total}` });
  } catch (e) {
    send(e.code === "42501" ? 403 : 400, { code: e.code, message: e.message });
  }
}).listen(54321, "127.0.0.1");
