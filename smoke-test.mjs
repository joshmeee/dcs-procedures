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
await page.screenshot({ path: path.join(root, "screenshot-desktop.png"), fullPage: true });

await page.getByLabel("Toggle step 1").click();
await page.getByRole("button", { name: /Hydraulic Failure/i }).click();
await page.getByRole("button", { name: /Engine Fire/i }).click();

const flashcardDownload = page.waitForEvent("download");
await page.getByRole("button", { name: /Export flashcards/i }).click();
const flashcard = await flashcardDownload;
await flashcard.saveAs(path.join(downloadsPath, flashcard.suggestedFilename()));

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
      flashcard: flashcard.suggestedFilename(),
      kneeboard: kneeboard.suggestedFilename(),
    },
    null,
    2,
  ),
);
