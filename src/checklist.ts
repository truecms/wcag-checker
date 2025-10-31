import { readFile } from "fs/promises";
import yaml from "yaml";

type Level = "A" | "AA" | "AAA";

export async function buildChecklist(level: Level) {
  const raw = await readFile("checklists/wcag22.yaml", "utf8");
  const data = yaml.parse(raw);
  const allowed = new Set(level === "AAA" ? ["A","AA","AAA"] : level === "AA" ? ["A","AA"] : ["A"]);
  const items = (data.criteria as any[])
    .filter(c => allowed.has(c.level))
    .map(c => ({
      id: c.id,
      name: c.name,
      level: c.level,
      normative: c.ai?.normative ?? c.normative,
      automated: c.automated ?? {},
      analyzers: c.analyzers ?? [],
      thresholds: c.thresholds ?? {}
    }));
  return items;
}
