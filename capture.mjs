import { chromium } from "playwright-core";
import fs from "node:fs";

const base = process.env.BASE_URL ?? "http://127.0.0.1:4173";
const outDir = "shots";
fs.mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch({
  headless: true,
  executablePath:
    process.env.EDGE_PATH ??
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  args: ["--disable-gpu"],
});

const page = await browser.newPage({
  viewport: { width: 1440, height: 1000 },
  deviceScaleFactor: 1,
});

async function go(path, wait = 1800) {
  await page.goto(base + path, { waitUntil: "networkidle" });
  await page.waitForTimeout(wait);
}

await go("/", 4200);
await page.screenshot({ path: `${outDir}/home-hero.png` });
await page.evaluate(() => window.scrollTo(0, 950));
await page.waitForTimeout(900);
await page.screenshot({ path: `${outDir}/home-folder.png` });
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await page.waitForTimeout(700);
await page.screenshot({ path: `${outDir}/home-about.png` });

await go("/work/product", 1700);
await page.screenshot({ path: `${outDir}/category-product.png` });
await page.getByText("蚀影·月晷").first().click();
await page.waitForTimeout(900);
console.log("After card click:", page.url());

await go("/project/moondial", 1300);
await page.screenshot({ path: `${outDir}/project-moondial.png` });
await page.evaluate(() => window.scrollTo(0, 920));
await page.waitForTimeout(500);
await page.screenshot({ path: `${outDir}/project-moondial-detail.png` });

await go("/work/aigc", 1700);
await page.screenshot({ path: `${outDir}/category-aigc.png` });

const title = await page.locator("body").innerText();
console.log("AIGC page text sample:", title.slice(0, 220).replace(/\n/g, " | "));
await browser.close();
