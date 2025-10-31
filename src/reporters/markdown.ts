import { writeFile, mkdir } from "fs/promises";

export async function writeMarkdownReport(state: any) {
  await mkdir(".wcag-ai/out", { recursive: true });
  const lines: string[] = [];
  lines.push(`# WCAG 2.2 audit for ${state.target ?? "component"}`);
  lines.push("");
  lines.push(`Level: ${state.level}`);
  lines.push("");
  for (const sc of state.checklist ?? []) {
    lines.push(`## ${sc.id} ${sc.name} (Level ${sc.level})`);
    lines.push(`Normative: ${sc.normative}`);
    lines.push("");
    lines.push(`Status: pending AI review`);
    lines.push("");
  }
  await writeFile(".wcag-ai/out/report.md", lines.join("\n"), "utf8");
}
