import AxeBuilder from "@axe-core/playwright";
import { expect, test as base, type Page } from "@playwright/test";
import pg from "pg";

let ip = 0;
const test = base.extend<{ problems: string[] }>({
  // Every test fails on console errors, and gets its own client IP for the rate limiter.
  problems: [
    async ({ page }, use) => {
      const problems: string[] = [];
      await page.context().setExtraHTTPHeaders({ "x-real-ip": `10.0.0.${++ip}` });
      await page.route(/google\.com\/maps/, (r) => r.fulfill({ contentType: "text/html", body: "<title>map</title>" }));
      page.on("pageerror", (e) => problems.push(e.message));
      page.on("console", (m) => m.type() === "error" && !/status of (409|422|429)/.test(m.text()) && problems.push(m.text()));
      await use(problems);
      expect(problems).toEqual([]);
    },
    { auto: true },
  ],
});

const CLINICS = ["premium-dental", "family-dental", "minimalist-dental", "advanced-dental", "emergency-dental"];
const TREATMENTS = ["dental-implants", "root-canal", "teeth-whitening", "orthodontics", "cosmetic-dentistry", "pediatric-dentistry"];
const PAGES = ["/", ...CLINICS.map((c) => `/${c}`), "/advanced-dental/treatments/root-canal", "/admin/login"];
const future = () => new Date(Date.now() + 5 * 86_400_000).toISOString().slice(0, 10);

async function query(sql: string, params: unknown[] = []) {
  const db = new pg.Client(process.env.DATABASE_URL);
  await db.connect();
  try {
    return (await db.query(sql, params)).rows;
  } finally {
    await db.end();
  }
}

async function loadAll(page: Page) {
  await page.evaluate(async () => {
    for (const img of document.images) {
      img.loading = "eager";
      await img.decode().catch(() => {});
    }
  });
}

test("homepage links to all five sites", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Dental Website Showcase");
  for (const c of CLINICS) await expect(page.locator(`main a[href="/${c}"]`)).toBeVisible();
  await page.locator('main a[href="/family-dental"]').click();
  await expect(page).toHaveURL(/family-dental/);
});

for (const path of PAGES) {
  for (const [label, width, height] of [["mobile", 375, 740], ["tablet", 768, 1000], ["desktop", 1366, 850]] as const) {
    test(`${path} on ${label}: loads cleanly, fits, images and accessibility`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      await loadAll(page);
      expect(await page.evaluate(() => [...document.images].filter((i) => !i.naturalWidth || !i.hasAttribute("alt")).map((i) => i.src))).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
      const axe = await new AxeBuilder({ page }).exclude("iframe").analyze();
      expect(axe.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).slice(0, 4).join(", ")}`)).toEqual([]);
    });
  }
}

for (const clinic of CLINICS) {
  test(`${clinic}: call, WhatsApp, validation and saved appointment`, async ({ page }) => {
    await page.goto(`/${clinic}`);
    await expect(page.locator('a[href="tel:+91XXXXXXXXXX"]').first()).toBeAttached();
    const wa = page.locator('a[href^="https://wa.me/"]').first();
    await expect(wa).toHaveAttribute("target", "_blank");
    await expect(wa).toHaveAttribute("rel", /noopener/);
    expect(decodeURIComponent((await wa.getAttribute("href"))!)).toContain("enquire about a dental appointment");

    const submit = page.getByRole("button", { name: "Request appointment" });
    await submit.click();
    await expect(page.getByText("Enter your full name.")).toBeVisible();
    await expect(page.getByLabel("Patient name")).toBeFocused();

    const n = CLINICS.indexOf(clinic);
    const fill = async () => {
      await page.getByLabel("Patient name").fill(`Test ${clinic}`);
      await page.getByLabel("Phone number").fill(`+91000000010${n}`);
      await page.getByLabel("Email", { exact: true }).fill("t@example.test");
      await page.getByLabel("Treatment", { exact: true }).selectOption({ index: 1 });
      await page.getByLabel("Preferred date").fill(future());
      await page.getByLabel("Preferred time").selectOption("10:00");
    };
    await fill();
    await submit.click();
    await expect(page.getByText("Your appointment request has been submitted successfully. Our clinic team will contact you.")).toBeVisible();
    const rows = await query("select status from appointments where clinic_type = $1 and patient_name = $2", [clinic, `Test ${clinic}`]);
    expect(rows).toEqual([{ status: "pending" }]);

    await fill();
    await submit.click();
    await expect(page.getByRole("alert").filter({ hasText: "already requested" })).toBeVisible();
  });
}

test("enquiry is saved", async ({ page }) => {
  await page.goto("/advanced-dental");
  await page.getByLabel("Your name").fill("Enquiry Tester");
  await page.getByLabel("Contact number").fill("+910000000200");
  await page.getByLabel("Email address").fill("e@example.test");
  await page.getByLabel("Your question").fill("Do you have parking nearby?");
  await page.getByRole("button", { name: "Send enquiry" }).click();
  await expect(page.getByText("Your enquiry has been sent.")).toBeVisible();
  expect((await query("select clinic_type from enquiries"))[0]).toEqual({ clinic_type: "advanced-dental" });
});

test("treatment pages, maps links, SEO files and security headers", async ({ page, request }) => {
  for (const slug of TREATMENTS) {
    const r = await page.goto(`/advanced-dental/treatments/${slug}`);
    expect(r?.status()).toBe(200);
    await expect(page.getByRole("heading", { name: "Benefits" })).toBeVisible();
    await page.locator("summary").first().click();
    await expect(page.locator("details[open] p")).toBeVisible();
  }
  for (const c of ["advanced-dental", "emergency-dental"]) {
    await page.goto(`/${c}`);
    await expect(page.locator('a[href^="https://www.google.com/maps/dir/"]')).toHaveAttribute("rel", /noopener/);
  }
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const c of CLINICS) expect(sitemap).toContain(`/${c}`);
  expect(await (await request.get("/robots.txt")).text()).toContain("Disallow: /admin");
  const headers = (await request.get("/")).headers();
  expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(headers["x-content-type-options"]).toBe("nosniff");
});

test("mobile menu and emergency call bar", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 740 });
  await page.goto("/emergency-dental");
  await expect(page.getByRole("complementary", { name: "Call the clinic" }).getByRole("link", { name: "Call Now" })).toBeInViewport();
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.getByRole("navigation", { name: "Mobile" }).getByRole("link", { name: "FAQs" }).click();
  await expect(page.getByRole("navigation", { name: "Mobile" })).toHaveCount(0);
});

test("API rejects bad input, foreign origins, floods; honeypot stores nothing", async ({ request }) => {
  const headers = { "x-real-ip": "10.9.9.9" };
  expect((await request.post("/api/appointments", { headers, data: {} })).status()).toBe(422);
  expect((await request.post("/api/appointments", { headers: { ...headers, origin: "https://evil.example" }, data: {} })).status()).toBe(403);
  const bot = { requestId: crypto.randomUUID(), clinicType: "premium-dental", name: "Bot", phone: "+910000000300", email: "b@example.test", message: "spam spam spam", website: "http://spam" };
  expect((await request.post("/api/enquiries", { headers, data: bot })).status()).toBe(200);
  expect(await query("select 1 from enquiries where name = 'Bot'")).toEqual([]);
  const codes: number[] = [];
  for (let i = 0; i < 7; i++) codes.push((await request.post("/api/appointments", { headers: { "x-real-ip": "10.9.9.8" }, data: {} })).status());
  expect(codes).toContain(429);
});

async function signIn(page: Page, email: string, password: string) {
  await page.goto("/admin/login");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill(password);
  await page.getByRole("button", { name: "Sign in" }).click();
}

test("admin: signed-out visitors are redirected", async ({ page }) => {
  await page.goto("/admin");
  await expect(page).toHaveURL(/\/admin\/login/);
  await page.goto("/admin/appointments/3f2c1a9e-1b2c-4d5e-8f90-123456789abc");
  await expect(page).toHaveURL(/\/admin\/login/);
});

test("admin: wrong password and non-admin are refused", async ({ page }) => {
  await signIn(page, "admin@example.test", "wrong");
  await expect(page.getByText("Email or password is incorrect.")).toBeVisible();
  await signIn(page, "user@example.test", process.env.TEST_PASSWORD!);
  await expect(page.getByText("This account does not have admin access.")).toBeVisible();
  await expect(page.getByText("Test premium-dental")).toHaveCount(0);
});

test("admin: dashboard, details, status change, enquiries, sign out", async ({ page }) => {
  await signIn(page, "admin@example.test", process.env.TEST_PASSWORD!);
  await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible();
  await expect(page.getByRole("link", { name: /Total appointments\s*5/ })).toBeVisible();
  await expect(page.getByRole("link", { name: /Pending\s*5/ })).toBeVisible();
  await expect(page.getByText("Enquiry Tester")).toBeVisible();
  expect((await new AxeBuilder({ page }).analyze()).violations.map((v) => v.id)).toEqual([]);
  await page.getByRole("link", { name: "Test premium-dental" }).click();
  await page.getByRole("button", { name: "Mark confirmed" }).click();
  await expect(page.getByRole("button", { name: "Mark confirmed" })).toHaveCount(0);
  await page.getByRole("link", { name: "Back to dashboard" }).click();
  await expect(page.getByRole("link", { name: /Confirmed\s*1/ })).toBeVisible();
  await page.getByRole("button", { name: "Sign out" }).click();
  await expect(page).toHaveURL(/\/admin\/login/);
  await page.goto("/admin");
  await expect(page).toHaveURL(/\/admin\/login/);
});
