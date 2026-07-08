import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const downloadsPath = path.join(root, "test-downloads");
await mkdir(downloadsPath, { recursive: true });

const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({
  viewport: { width: 1440, height: 980 },
  acceptDownloads: true,
});
const page = await context.newPage();

await page.goto("http://127.0.0.1:5177", { waitUntil: "networkidle" });
const catalogText = await page.locator(".brand span").textContent();
const catalogMatch = catalogText?.match(/(\d+) modules \/ (\d+) procedures/);
if (!catalogMatch || Number(catalogMatch[1]) < 1 || Number(catalogMatch[2]) < 1) {
  throw new Error(`Unexpected catalog summary: ${catalogText}`);
}
await page.screenshot({ path: path.join(root, "screenshot-desktop.png"), fullPage: true });

await page.getByLabel("Toggle step 1").click();
await page.getByRole("button", { name: /Hydraulic Failure/i }).click();
await page.getByRole("button", { name: /Engine Fire/i }).click();

const procedureCardDownload = page.waitForEvent("download");
await page.getByRole("button", { name: /Export module cards/i }).click();
const procedureCard = await procedureCardDownload;
await procedureCard.saveAs(path.join(downloadsPath, procedureCard.suggestedFilename()));

const allCardDownload = page.waitForEvent("download");
await page.getByRole("button", { name: /Export all cards/i }).click();
const allCards = await allCardDownload;
await allCards.saveAs(path.join(downloadsPath, allCards.suggestedFilename()));

const kneeboardDownload = page.waitForEvent("download");
await page.getByRole("button", { name: /Export kneeboard PNG/i }).click();
const kneeboard = await kneeboardDownload;
await kneeboard.saveAs(path.join(downloadsPath, kneeboard.suggestedFilename()));

await page.setViewportSize({ width: 390, height: 840 });
await page.screenshot({ path: path.join(root, "screenshot-mobile.png"), fullPage: true });

await browser.close();

console.log(
  JSON.stringify(
    {
      ok: true,
      catalog: catalogText,
      procedureCard: procedureCard.suggestedFilename(),
      allCards: allCards.suggestedFilename(),
      kneeboard: kneeboard.suggestedFilename(),
    },
    null,
    2,
  ),
);
