import { chromium, Browser } from "playwright";
import AxeBuilder from "@axe-core/playwright";

export async function collectFromUrl(target: string, headful = false) {
  const browser: Browser = await chromium.launch({ headless: !headful });
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto(target, { waitUntil: "domcontentloaded" });

  const axe = new AxeBuilder({ page }).withTags(["wcag2a","wcag2aa","wcag2aaa"]);
  const axeResults = await axe.analyze();

  const html = await page.content();
  const screenshot = await page.screenshot({ fullPage: true });
  const focusTrace = await traceFocusOrder(page);
  const pointerTargets = await measurePointerTargets(page);
  const colourFindings = await sampleColours(page);

  await browser.close();
  return { mode: "url", target, html, screenshot, axeResults, focusTrace, pointerTargets, colourFindings };
}

// Stubs. Implementations should collect structured evidence for AI.
async function traceFocusOrder(page: any) { return { steps: [] }; }
async function measurePointerTargets(page: any) { return { items: [] }; }
async function sampleColours(page: any) { return { pairs: [] }; }
