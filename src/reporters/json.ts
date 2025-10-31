import { writeFile, mkdir } from "fs/promises";

export async function writeJsonReport(state: any) {
  await mkdir(".wcag-ai/out", { recursive: true });
  await writeFile(".wcag-ai/out/report.json", JSON.stringify(state, null, 2));
}
