import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { after, test } from "node:test";
import pg from "pg";

const db = new pg.Client(process.env.DATABASE_URL);
await db.connect();
after(() => db.end());

const newUser = async (email, role = "user") => {
  const { rows } = await db.query("insert into auth.users (email) values ($1) returning id", [email]);
  await db.query("update public.profiles set role = $1 where id = $2", [role, rows[0].id]);
  return rows[0].id;
};
const admin = await newUser("admin@example.test", "admin");
const user = await newUser("user@example.test");

/** Runs one statement as a Supabase role, inside a transaction. */
async function as(role, sub, sql, params) {
  await db.query("begin");
  try {
    await db.query(`set local role ${role}`);
    await db.query("select set_config('request.jwt.claim.sub', $1, true)", [sub ?? ""]);
    const result = await db.query(sql, params);
    await db.query("commit");
    return result;
  } catch (error) {
    await db.query("rollback");
    throw error;
  }
}

const day = (n) => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(Date.now() + n * 86_400_000);
const book = async (over = {}) => {
  const a = { id: randomUUID(), clinic: "premium-dental", phone: "+910000000001", date: day(3), time: "10:00", ...over };
  const { rows } = await as("anon", null, "select public.submit_appointment($1,$2,'Test Person',$3,'t@example.test','Cleaning',$4,$5,'') as r", [a.id, a.clinic, a.phone, a.date, a.time]);
  return rows[0].r;
};
const denied = (p) => assert.rejects(p, /permission denied|row-level security/);

test("anonymous visitors can submit through the function", async () => {
  const id = randomUUID();
  assert.equal(await book({ id }), "ok");
  assert.equal(await book({ id }), "ok", "a retry is accepted");
  const { rows } = await db.query("select count(*)::int n, min(status) s from public.appointments");
  assert.deepEqual(rows[0], { n: 1, s: "pending" }, "but stored once, as pending");
});

test("anonymous visitors cannot read, insert or change tables", async () => {
  for (const t of ["appointments", "enquiries", "profiles"]) await denied(as("anon", null, `select * from public.${t}`));
  await denied(as("anon", null, "update public.appointments set status = 'confirmed'"));
  await denied(as("anon", null, "delete from public.appointments"));
  await denied(as("anon", null, "insert into public.enquiries (request_id, clinic_type, name, phone, email, message) values (gen_random_uuid(),'premium-dental','ab','12345678','a@b.co','hello there')"));
  await denied(as("anon", null, "select public.is_admin()"));
});

test("duplicate slot, bad date, bad clinic and repeat phone are refused", async () => {
  assert.equal(await book(), "duplicate");
  assert.equal(await book({ date: day(-1) }), "invalid_date");
  assert.equal(await book({ date: day(400) }), "invalid_date");
  await assert.rejects(book({ clinic: "other", time: "11:00" }), /check constraint/);
  assert.equal(await book({ time: "11:00" }), "ok");
  assert.equal(await book({ time: "12:00" }), "ok");
  assert.equal(await book({ time: "14:00" }), "rate_limited");
});

test("a signed-in non-admin sees no patient data and cannot gain the role", async () => {
  assert.equal((await as("authenticated", user, "select * from public.appointments")).rowCount, 0);
  assert.equal((await as("authenticated", user, "update public.appointments set status = 'confirmed'")).rowCount, 0);
  assert.equal((await as("authenticated", user, "select * from public.profiles")).rowCount, 1);
  await denied(as("authenticated", user, "update public.profiles set role = 'admin'"));
});

test("an admin can read, and change status only", async () => {
  assert.equal((await as("authenticated", admin, "select * from public.appointments")).rowCount, 3);
  assert.equal((await as("authenticated", admin, "update public.appointments set status = 'confirmed'")).rowCount, 3);
  await denied(as("authenticated", admin, "update public.appointments set patient_name = 'Changed'"));
  await denied(as("authenticated", admin, "delete from public.appointments"));
  await assert.rejects(as("authenticated", admin, "update public.appointments set status = 'done'"), /check constraint/);
});
