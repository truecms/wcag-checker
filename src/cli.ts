import { Command } from "commander";
import inquirer from "inquirer";
import { runUrl, runComponent, preparePrompts, writeReports } from "./runner.js";

const program = new Command();

program
  .name("wcag-ai")
  .description("AI-assisted WCAG 2.2 checker");

program
  .command("url")
  .argument("<target>", "URL to audit")
  .option("-l, --level <A|AA|AAA>", "conformance level")
  .option("--headful", "run browser headful")
  .action(async (target, opts) => {
    const level = await askLevel(opts.level);
    const result = await runUrl({ target, level, headful: !!opts.headful });
    await preparePrompts(result);
    await writeReports(result);
  });

program
  .command("component")
  .requiredOption("--html <path>", "path to HTML file")
  .option("--css <path...>", "optional CSS files")
  .option("-l, --level <A|AA|AAA>", "conformance level")
  .action(async (opts) => {
    const level = await askLevel(opts.level);
    const result = await runComponent({ html: opts.html, css: opts.css ?? [], level });
    await preparePrompts(result);
    await writeReports(result);
  });

program
  .command("prompts")
  .description("regenerate AI prompt files from last run artefacts")
  .action(async () => { await preparePrompts(); });

program
  .command("report")
  .description("emit Markdown and JSON reports from last run")
  .action(async () => { await writeReports(); });

program.parse();

async function askLevel(input?: string): Promise<"A"|"AA"|"AAA"> {
  const valid = ["A","AA","AAA"];
  if (input && valid.includes(input)) return input as any;
  const { level } = await inquirer.prompt([{ type: "list", name: "level", message: "Choose WCAG level", choices: valid }]);
  return level;
}
