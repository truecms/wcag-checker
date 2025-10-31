# Repository Guidelines

## Project Structure & Module Organization
- `src/cli.ts` provides the `wcag-ai` entrypoint and wires user prompts to the audit runner.
- `src/analyzers/`, `src/collectors/`, and `src/reporters/` encapsulate detection, data gathering, and output routines; keep new logic within the relevant folder so cross-cutting dependencies stay minimal.
- `checklists/wcag22.yaml` defines the WCAG criteria catalogue that analyzers reference.
- `examples/` and `prompts/` hold sample HTML inputs and prompt templates; reuse them when prototyping new checks.
- `scripts/` hosts automation such as `run-codex-on-prompts.sh`; `dist/` is build output and stays untracked.

## Build, Test, and Development Commands
- `npm install` installs TypeScript, Playwright, and axe-core dependencies. Run `npx playwright install` once to fetch browsers.
- `npm run build` runs `tsc` with `strict` settings, producing the CLI bundle in `dist/`.
- `npm run audit:url https://example.com` launches a headless audit; add `--headful` when debugging.
- `npm run audit:component -- --html examples/component.html --css examples/styles.css` evaluates local fragments.
- `npm run report` regenerates Markdown/JSON artefacts from the last audit, while `npm run codex:prep` and `npm run codex:run` refresh and execute AI prompt scaffolds.

## Coding Style & Naming Conventions
- Follow the existing two-space indentation and keep trailing commas where they already appear; prefer `const` and explicit return types under the strict TypeScript compiler.
- Use `camelCase` for functions and variables, `PascalCase` for exported types and classes, and group related exports at file bottoms to keep import graphs predictable.
- Organise new analyser or reporter modules as small, composable functions; keep CLI-facing names imperative (`runUrl`, `writeReports`) and persist shared utilities under `src/collectors`.

## Testing & Verification
- There is no dedicated test runner; validate changes by exercising the `audit:url` and `audit:component` flows and diff the regenerated `prompts/` and reports for expected coverage.
- When adding new analyzers, supply representative HTML/CSS under `examples/` and note acceptance criteria in the generated Markdown so future audits stay reproducible.

## Commit & Pull Request Guidelines
- Follow `/Users/ivan/.claude/docs/development/GIT_CONVENTIONS.md`: conventional commit prefixes (`feat`, `fix`, `chore`, etc.) with concise scopes.
- Reference the relevant issue in the body, enumerate manual verification (`npm run build`, audit commands), and attach artefact snippets or screenshots when the output changes.
- Pull requests should summarise the WCAG criteria impacted, note any new configuration, and call out follow-up work so reviewers can focus on accessibility implications first.
