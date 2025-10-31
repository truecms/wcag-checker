import { chromium } from "playwright";
import { readFile } from "fs/promises";
import path from "node:path";
import AxeBuilder from "@axe-core/playwright";

export async function collectFromComponent(htmlPath: string, cssPaths: string[]) {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const html = await readFile(htmlPath, "utf8");
  const styles = await Promise.all(cssPaths.map(p => readFile(p, "utf8")));
  const doc = `<!doctype html><html><head>${styles.map(s => `<style>${s}</style>`).join("")}</head><body>${html}</body></html>`;
  await page.setContent(doc, { waitUntil: "domcontentloaded" });

  const axe = new AxeBuilder({ page }).withTags(["wcag2a","wcag2aa","wcag2aaa"]);
  const axeResults = await axe.analyze();

  const screenshot = await page.screenshot();
  await browser.close();
  return { mode: "component", target: path.basename(htmlPath), html: doc, screenshot, axeResults };
}
