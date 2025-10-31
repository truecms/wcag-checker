import { writeFile, mkdir, readFile } from "fs/promises";
import { collectFromUrl } from "./collectors/page.js";
import { collectFromComponent } from "./collectors/component.js";
import { buildChecklist } from "./checklist.js";
import { writeJsonReport } from "./reporters/json.js";
import { writeMarkdownReport } from "./reporters/markdown.js";

type Level = "A" | "AA" | "AAA";

type RunCtx = {
  target?: string;
  level: Level;
  html?: string;
  axeResults?: any;
  focusTrace?: any;
  pointerTargets?: any;
  colourFindings?: any;
  screenshot?: Buffer;
  checklist?: any[];
};

export async function runUrl(opts: { target: string; level: Level; headful?: boolean }) {
  const collected = await collectFromUrl(opts.target, opts.headful);
  return await enrich(collected, opts.level);
}

export async function runComponent(opts: { html: string; css: string[]; level: Level }) {
  const collected = await collectFromComponent(opts.html, opts.css);
  return await enrich(collected, opts.level);
}

async function enrich(collected: any, level: Level) {
  const checklist = await buildChecklist(level);
  return { ...collected, checklist, level };
}

export async function preparePrompts(ctx?: RunCtx) {
  const state = ctx ?? JSON.parse(await readFile(".wcag-ai/last.json","utf8"));
  await mkdir(".wcag-ai/prompts", { recursive: true });
  const sys = await readFile("prompts/system.md","utf8");
  const tpl = await readFile("prompts/criterion.md","utf8");

  for (const sc of state.checklist ?? []) {
    const body = tpl
      .replaceAll("{{SC_ID}}", sc.id)
      .replaceAll("{{SC_NAME}}", sc.name)
      .replaceAll("{{LEVEL}}", sc.level)
      .replaceAll("{{NORMATIVE}}", sc.normative)
      .replaceAll("{{HTML}}", safe(state.html ?? ""))
      .replaceAll("{{AXE}}", JSON.stringify(state.axeResults ?? {}))
      .replaceAll("{{FOCUS}}", JSON.stringify(state.focusTrace ?? {}))
      .replaceAll("{{TARGETS}}", JSON.stringify(state.pointerTargets ?? {}))
      .replaceAll("{{COLOUR}}", JSON.stringify(state.colourFindings ?? {}));
    await writeFile(`.wcag-ai/prompts/${sc.id}.md`, sys + "\n\n" + body, "utf8");
  }

  await mkdir(".wcag-ai", { recursive: true });
  await writeFile(".wcag-ai/last.json", JSON.stringify(state, null, 2));
}

export async function writeReports(ctx?: RunCtx) {
  const state = ctx ?? JSON.parse(await readFile(".wcag-ai/last.json","utf8"));
  await writeJsonReport(state);
  await writeMarkdownReport(state);
}

function safe(s: string) {
  return s.length > 200000 ? s.slice(0, 200000) + "\n<!-- truncated -->" : s;
}
