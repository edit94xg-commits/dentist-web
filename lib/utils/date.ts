/** Calendar date (YYYY-MM-DD) in the clinic's time zone. */
export function clinicDate(offsetDays = 0, now = Date.now()) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(now + offsetDays * 86_400_000);
}
