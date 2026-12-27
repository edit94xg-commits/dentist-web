// Regenerates the homepage preview images and og.png. Run with the app on PORT (default 3000).
import { chromium } from "@playwright/test";

const base = `http://localhost:${process.env.PORT ?? 3000}`;
const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
for (const id of ["premium", "family", "minimalist", "advanced", "emergency"]) {
  await page.goto(`${base}/${id}-dental`, { waitUntil: "networkidle" });
  await page.screenshot({ path: `public/images/previews/${id}-dental.jpg`, type: "jpeg", quality: 80 });
}
await page.setViewportSize({ width: 1200, height: 630 });
await page.goto(base, { waitUntil: "networkidle" });
await page.screenshot({ path: "public/og.png" });
await browser.close();
