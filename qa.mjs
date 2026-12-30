import { chromium } from "playwright-core";

const base = process.env.BASE_URL ?? "http://127.0.0.1:4173";
const edge =
  process.env.EDGE_PATH ??
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";

const browser = await chromium.launch({ headless: true, executablePath: edge, args: ["--disable-gpu"] });
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
const page = await context.newPage();

const problems = [];
page.on("console", (message) => {
  if (message.type() === "error") problems.push(`console: ${message.text()}`);
});
page.on("pageerror", (error) => problems.push(`pageerror: ${error.message}`));
page.on("requestfailed", (request) =>
  problems.push(`requestfailed: ${request.url()} ${request.failure()?.errorText ?? ""}`),
);
page.on("response", (response) => {
  if (response.status() >= 400) problems.push(`http ${response.status()}: ${response.url()}`);
});

const projectSlugs = [
  "moondial",
  "safesight",
  "somna",
  "artificial-eden",
  "asset-studies",
  "horizon",
  "dongfang",
  "plastic",
  "build-art",
  "identity",
  "motion",
  "water",
  "street",
  "still",
];
const categorySlugs = ["product", "game", "aigc", "photo", "visual"];

for (const slug of projectSlugs) {
  await page.goto(`${base}/project/${slug}`, { waitUntil: "networkidle" });
  const notFound = await page.getByText("404 / NOT FOUND").count();
  const h1 = await page.locator("h1").first().innerText().catch(() => "(no h1)");
  console.log(`${notFound === 0 ? "OK " : "404"} project/${slug} -> ${h1}`);
}
for (const slug of categorySlugs) {
  await page.goto(`${base}/work/${slug}`, { waitUntil: "networkidle" });
  const h1 = await page.locator("h1").first().innerText().catch(() => "(no h1)");
  console.log(`OK  work/${slug} -> ${h1}`);
}

await page.goto(`${base}/`, { waitUntil: "networkidle" });
await page.waitForTimeout(4200);
await page.setViewportSize({ width: 390, height: 844 });
await page.waitForTimeout(1200);
await page.screenshot({ path: "shots/mobile-home.png" });
await page.goto(`${base}/work/product`, { waitUntil: "networkidle" });
await page.waitForTimeout(1200);
await page.screenshot({ path: "shots/mobile-category.png", fullPage: false });
await page.goto(`${base}/project/moondial`, { waitUntil: "networkidle" });
await page.waitForTimeout(900);
await page.screenshot({ path: "shots/mobile-project.png", fullPage: false });

console.log("\nProblems:", problems.length ? "\n" + [...new Set(problems)].join("\n") : "none");
await browser.close();
