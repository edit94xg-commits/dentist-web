import assert from "node:assert/strict";
import { test } from "node:test";
import { clinicDate } from "../../lib/utils/date.ts";
import { rateLimit } from "../../lib/utils/rate-limit.ts";
import { appointmentSchema, fieldErrors } from "../../lib/validations/forms.ts";

const valid = {
  requestId: "3f2c1a9e-1b2c-4d5e-8f90-123456789abc", clinicType: "family-dental", patientName: "Test Person",
  phone: "+91 00000-00000", email: "a@example.com", treatment: "Teeth cleaning", preferredDate: clinicDate(2), preferredTime: "10:00",
};

test("accepts a valid request and normalises the phone", () => {
  assert.equal(appointmentSchema.parse(valid).phone, "+910000000000");
});
test("reports each bad field", () => {
  const r = appointmentSchema.safeParse({ ...valid, phone: "12", email: "x", preferredDate: clinicDate(-1), preferredTime: "03:00", clinicType: "x" });
  assert.equal(r.success, false);
  assert.deepEqual(Object.keys(fieldErrors(r.error!)).sort(), ["clinicType", "email", "phone", "preferredDate", "preferredTime"]);
});
test("rejects impossible calendar dates", () => {
  assert.equal(appointmentSchema.safeParse({ ...valid, preferredDate: "2027-02-30" }).success, false);
});
test("rate limiter blocks the sixth call, then recovers", () => {
  for (let i = 0; i < 5; i++) assert.equal(rateLimit("k", 5, 1000, 100), true);
  assert.equal(rateLimit("k", 5, 1000, 200), false);
  assert.equal(rateLimit("k", 5, 1000, 2000), true);
});
